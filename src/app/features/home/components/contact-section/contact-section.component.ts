import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import {
  COMPANY_EMAIL,
  COMPANY_PHONES,
  CONTACT_FORM_ENDPOINT,
  buildWhatsAppUrl,
} from '../../../../core/contact/company-contact';
import { ContactIntentService } from '../../../../core/contact/contact-intent.service';
import { LanguageService } from '../../../../core/i18n/language.service';
import { NtMagneticDirective } from '../../../../shared/directives/nt-magnetic.directive';
import { NtSpotlightDirective } from '../../../../shared/directives/nt-spotlight.directive';
import { NtIconComponent } from '../../../../shared/ui/nt-icon.component';
import { LocalizedText } from '../../../solutions/models/solution.model';

interface InquiryTopic {
  readonly id: string;
  readonly label: LocalizedText;
}

const INQUIRY_TOPICS: readonly InquiryTopic[] = [
  { id: 'queue', label: { en: 'Queue Management', ar: 'إدارة الانتظار' } },
  { id: 'parking', label: { en: 'Parking Systems', ar: 'أنظمة المواقف' } },
  { id: 'feedback', label: { en: 'Customer Survey', ar: 'استبيانات العملاء' } },
  { id: 'traffic', label: { en: 'Traffic Control', ar: 'إدارة المرور' } },
  { id: 'security', label: { en: 'AI Vision & Security', ar: 'الأمن والرؤية الذكية' } },
  { id: 'hardware', label: { en: 'Kiosks & Displays', ar: 'أجهزة الكيوسك والشاشات' } },
];

const CONTACT_SUBMIT_TIMEOUT_MS = 12_000;

function trimmedRequiredValidator(control: AbstractControl): ValidationErrors | null {
  const val = typeof control.value === 'string' ? control.value.trim() : '';
  return val.length > 0 ? null : { required: true };
}

function trimmedMinLengthValidator(min: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const val = typeof control.value === 'string' ? control.value.trim() : '';
    if (!val.length) return null;
    return val.length >= min ? null : { minlength: { requiredLength: min, actualLength: val.length } };
  };
}

function phoneFormatValidator(control: AbstractControl): ValidationErrors | null {
  const val = typeof control.value === 'string' ? control.value.trim() : '';
  if (!val.length) return null;
  if (!/^[+\d()\s.-]+$/.test(val)) {
    return { phoneFormat: true };
  }
  const digits = val.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 16 ? null : { phoneFormat: true };
}

@Component({
  selector: 'app-contact-section',
  imports: [ReactiveFormsModule, NtIconComponent, NtSpotlightDirective, NtMagneticDirective],
  templateUrl: './contact-section.component.html',
  styleUrl: './contact-section.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactSectionComponent implements AfterViewInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly document = inject(DOCUMENT);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly langService = inject(LanguageService);
  private readonly contactIntent = inject(ContactIntentService);
  private readonly route = inject(ActivatedRoute, { optional: true });
  private readonly hostEl = inject(ElementRef<HTMLElement>);
  private readonly ngZone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  protected readonly lang = this.langService.lang;
  protected readonly topics = INQUIRY_TOPICS;
  protected readonly companyEmail = COMPANY_EMAIL;
  protected readonly phones = COMPANY_PHONES;
  protected readonly mapsLink = 'https://maps.app.goo.gl/wRaZuHYx6UQc4bCj9';
  protected readonly mapEmbedUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    'https://www.google.com/maps?q=Niletronix+For+Advanced+Solutions@30.10099,31.3179473&z=16&output=embed',
  );

  protected readonly selectedTopic = signal<string>('queue');
  protected readonly isDemoMode = signal<boolean>(false);
  protected readonly demoProductName = signal<string | null>(null);
  protected readonly submitted = signal<boolean>(false);
  protected readonly submittedMailtoHref = signal<string>(`mailto:${COMPANY_EMAIL}`);
  protected readonly sending = signal<boolean>(false);
  protected readonly sendFailed = signal<boolean>(false);
  protected readonly mapReady = signal<boolean>(false);
  protected readonly mapActive = signal<boolean>(false);
  protected readonly emailCopied = signal<boolean>(false);
  private copyTimer: ReturnType<typeof setTimeout> | null = null;
  private submitAbortController: AbortController | null = null;
  private mapObserver: IntersectionObserver | null = null;
  private querySub: Subscription | null = null;

  protected readonly formWhatsAppHref = computed(() => {
    const topic = this.topics.find((item) => item.id === this.selectedTopic());
    const isAr = this.lang() === 'ar';
    const targetName = this.demoProductName() ?? (topic ? (isAr ? topic.label.ar : topic.label.en) : '');

    if (this.isDemoMode()) {
      return buildWhatsAppUrl(
        isAr
          ? `مرحباً نايلترونيكس، أرغب في طلب عرض تجريبي لـ ${targetName}.`
          : `Hello Niletronix, I would like to request a live demo for ${targetName}.`,
      );
    }

    return buildWhatsAppUrl(
      isAr
        ? `مرحباً نايلترونيكس، أرغب في استشارة فنية بخصوص ${targetName}.`
        : `Hello Niletronix, I would like a technical consultation regarding ${targetName}.`,
    );
  });

  constructor() {
    effect(() => {
      const intent = this.contactIntent.intent();
      if (!intent) return;
      if (this.topics.some((item) => item.id === intent.topicId)) {
        this.selectedTopic.set(intent.topicId);
      }
      this.isDemoMode.set(intent.mode === 'demo');
      this.demoProductName.set(intent.productName ?? null);
    });

    this.querySub =
      this.route?.queryParamMap.subscribe((params) => {
        const topic = params.get('topic');
        const intent = params.get('intent');
        const product = params.get('product');
        if (topic && this.topics.some((item) => item.id === topic)) {
          this.selectedTopic.set(topic);
        }
        if (intent === 'demo') {
          this.isDemoMode.set(true);
          this.demoProductName.set(product);
        }
      }) ?? null;
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    if (typeof IntersectionObserver === 'undefined') {
      this.mapReady.set(true);
      return;
    }

    this.ngZone.runOutsideAngular(() => {
      this.mapObserver = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            this.mapObserver?.disconnect();
            this.mapObserver = null;
            this.ngZone.run(() => this.mapReady.set(true));
          }
        },
        { rootMargin: '500px 0px' },
      );
      this.mapObserver.observe(this.hostEl.nativeElement);
    });
  }

  ngOnDestroy(): void {
    this.submitAbortController?.abort();
    this.submitAbortController = null;
    this.mapObserver?.disconnect();
    this.mapObserver = null;
    this.querySub?.unsubscribe();
    this.querySub = null;
    if (this.copyTimer) {
      clearTimeout(this.copyTimer);
      this.copyTimer = null;
    }
  }

  protected readonly contactForm = this.fb.nonNullable.group({
    fullName: ['', [trimmedRequiredValidator, trimmedMinLengthValidator(2)]],
    organization: ['', [trimmedRequiredValidator]],
    email: ['', [trimmedRequiredValidator, Validators.email]],
    phone: ['', [trimmedRequiredValidator, phoneFormatValidator]],
    message: ['', [trimmedRequiredValidator, trimmedMinLengthValidator(10)]],
  });

  protected t(text: LocalizedText): string {
    return this.lang() === 'ar' ? text.ar : text.en;
  }

  protected selectTopic(id: string): void {
    this.selectedTopic.set(id);
    this.demoProductName.set(null);
  }

  protected activateMap(): void {
    this.mapActive.set(true);
  }

  protected deactivateMap(): void {
    this.mapActive.set(false);
  }

  protected onMapKeydown(event: KeyboardEvent): void {
    if (this.mapActive()) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.activateMap();
    }
  }

  protected copyEmail(): void {
    if (!this.isBrowser) return;
    const markCopied = () => {
      this.emailCopied.set(true);
      if (this.copyTimer) clearTimeout(this.copyTimer);
      this.copyTimer = setTimeout(() => {
        this.emailCopied.set(false);
        this.copyTimer = null;
      }, 2000);
    };
    const tryFallback = () => {
      if (this.fallbackCopy(this.companyEmail)) {
        markCopied();
      }
    };

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(this.companyEmail).then(markCopied, tryFallback);
    } else {
      tryFallback();
    }
  }

  private fallbackCopy(text: string): boolean {
    const input = this.document.createElement('textarea');
    input.value = text;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    this.document.body.appendChild(input);
    input.select();
    try {
      return this.document.execCommand('copy');
    } catch {
      return false;
    } finally {
      this.document.body.removeChild(input);
    }
  }

  protected async onSubmit(): Promise<void> {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.focusFirstInvalidField();
      return;
    }
    if (this.sending()) return;

    const raw = this.contactForm.getRawValue();
    const fullName = raw.fullName.trim();
    const organization = raw.organization.trim();
    const email = raw.email.trim();
    const phone = raw.phone.trim();
    const message = raw.message.trim();
    const topic = this.topics.find((item) => item.id === this.selectedTopic());
    const topicLabel = topic ? topic.label.en : this.selectedTopic();
    const productSuffix = this.demoProductName() ? ` / ${this.demoProductName()}` : '';
    const requestType = this.isDemoMode() ? 'Demo Request' : 'Consultation';
    const subjectText = `Niletronix ${requestType} — ${topicLabel}${productSuffix} (${organization})`;
    const bodyText =
      `Request Type: ${requestType}\n` +
      `Solution of Interest: ${topicLabel}${productSuffix}\n` +
      `Full Name: ${fullName}\n` +
      `Company / Facility: ${organization}\n` +
      `Work Email: ${email}\n` +
      `Phone: ${phone}\n\n` +
      `Project Details:\n${message}`;
    this.submittedMailtoHref.set(
      `mailto:${this.companyEmail}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`,
    );

    this.sending.set(true);
    this.sendFailed.set(false);
    this.submitted.set(false);
    this.submitAbortController?.abort();
    const controller = new AbortController();
    this.submitAbortController = controller;
    const timeoutId = setTimeout(() => controller.abort(), CONTACT_SUBMIT_TIMEOUT_MS);

    try {
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          _subject: subjectText,
          _template: 'table',
          _replyto: email,
          'Request Type': requestType,
          'Solution of Interest': `${topicLabel}${productSuffix}`,
          'Full Name': fullName,
          'Company / Facility': organization,
          'Work Email': email,
          Phone: phone,
          'Project Details': message,
          Language: this.lang(),
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        success?: string | boolean;
      } | null;
      const ok = response.ok && result !== null && String(result.success) === 'true';
      if (ok) {
        this.submitted.set(true);
        this.sendFailed.set(false);
      } else {
        this.sendFailed.set(true);
      }
    } catch {
      this.sendFailed.set(true);
    } finally {
      clearTimeout(timeoutId);
      if (this.submitAbortController === controller) {
        this.submitAbortController = null;
      }
      this.sending.set(false);
    }
  }

  protected retryForm(): void {
    this.sendFailed.set(false);
    this.submitted.set(false);
  }

  protected resetForm(): void {
    this.contactForm.reset();
    this.submitted.set(false);
    this.sendFailed.set(false);
    this.isDemoMode.set(false);
    this.demoProductName.set(null);
    this.contactIntent.clear();
  }

  private focusFirstInvalidField(): void {
    if (!this.isBrowser) return;
    const order: readonly {
      name: 'fullName' | 'organization' | 'email' | 'phone' | 'message';
      id: string;
    }[] = [
      { name: 'fullName', id: 'nt-full-name' },
      { name: 'organization', id: 'nt-org' },
      { name: 'email', id: 'nt-email' },
      { name: 'phone', id: 'nt-phone' },
      { name: 'message', id: 'nt-message' },
    ];

    const firstInvalid = order.find((item) => this.contactForm.controls[item.name].invalid);
    if (!firstInvalid) return;

    queueMicrotask(() => {
      const inputEl = document.getElementById(firstInvalid.id);
      if (!inputEl) return;
      const fieldGroup = inputEl.closest<HTMLElement>('.field-group');
      if (fieldGroup) {
        fieldGroup.classList.remove('is-shaking');
        void fieldGroup.offsetWidth;
        fieldGroup.classList.add('is-shaking');
        setTimeout(() => fieldGroup.classList.remove('is-shaking'), 420);
      }

      const rect = inputEl.getBoundingClientRect();
      if (rect.top < 88 || rect.bottom > window.innerHeight - 60) {
        const reducedMotion =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({
          top: Math.max(0, rect.top + window.scrollY - 110),
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
      }
      inputEl.focus({ preventScroll: true });
    });
  }

  protected hasError(
    controlName: 'fullName' | 'organization' | 'email' | 'phone' | 'message',
  ): boolean {
    const ctrl = this.contactForm.controls[controlName];
    return ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }

  protected getErrorMessage(
    controlName: 'fullName' | 'organization' | 'email' | 'phone' | 'message',
  ): string {
    const ctrl = this.contactForm.controls[controlName];
    if (!ctrl.errors) return '';
    const isAr = this.lang() === 'ar';

    if (ctrl.errors['required']) {
      switch (controlName) {
        case 'fullName':
          return isAr ? 'الاسم الكامل مطلوب.' : 'Full name is required.';
        case 'organization':
          return isAr ? 'اسم الشركة أو المنشأة مطلوب.' : 'Company or facility name is required.';
        case 'email':
          return isAr ? 'البريد الإلكتروني مطلوب.' : 'Work email is required.';
        case 'phone':
          return isAr ? 'رقم الهاتف مطلوب.' : 'Phone number is required.';
        case 'message':
          return isAr ? 'تفاصيل المشروع مطلوبة.' : 'Project details are required.';
      }
    }

    if (ctrl.errors['email']) {
      return isAr ? 'أدخل بريداً إلكترونياً صالحاً.' : 'Enter a valid email address.';
    }

    if (ctrl.errors['phoneFormat']) {
      return isAr ? 'أدخل رقم هاتف صحيحاً (7 أرقام على الأقل).' : 'Enter a valid phone number (at least 7 digits).';
    }

    if (ctrl.errors['minlength']) {
      if (controlName === 'phone') {
        return isAr ? 'أدخل رقم هاتف صحيحاً.' : 'Enter a valid phone number.';
      }
      if (controlName === 'message') {
        return isAr
          ? 'أضف تفاصيل مختصرة لا تقل عن 10 أحرف.'
          : 'Please share at least 10 characters about your project.';
      }
      return isAr ? 'القيمة المدخلة قصيرة جداً.' : 'Value is too short.';
    }

    return '';
  }
}
