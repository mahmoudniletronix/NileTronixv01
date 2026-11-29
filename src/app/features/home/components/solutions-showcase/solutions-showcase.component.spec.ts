import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../../../app.routes';
import { LanguageService } from '../../../../core/i18n/language.service';
import { SolutionsShowcaseComponent } from './solutions-showcase.component';

describe('SolutionsShowcaseComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolutionsShowcaseComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should render all 5 chapters with Q-Control active and arrow controls for its 3 screens', () => {
    const fixture = TestBed.createComponent(SolutionsShowcaseComponent);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const chapters = el.querySelectorAll('.story-chapter');
    const dashes = el.querySelectorAll('.screen-dash');

    expect(chapters.length).toBe(5);
    expect(chapters[0].classList.contains('is-active')).toBe(true);
    expect(chapters[0].querySelector('.chapter-title')?.textContent?.trim()).toBe('Q-Control');
    expect(dashes.length).toBe(3);
    expect(dashes[0].classList.contains('is-active')).toBe(true);
    expect(el.querySelector('.caption-title')?.textContent?.trim()).toBe('Hall Display');
  });

  it('should cycle screens via next/prev arrow buttons and switch chapters cleanly', () => {
    const fixture = TestBed.createComponent(SolutionsShowcaseComponent);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const nextBtn = el.querySelector('.screen-arrow-next') as HTMLButtonElement;
    const prevBtn = el.querySelector('.screen-arrow-prev') as HTMLButtonElement;

    nextBtn.click();
    fixture.detectChanges();
    expect(el.querySelector('.caption-title')?.textContent?.trim()).toBe('Window Display');

    prevBtn.click();
    fixture.detectChanges();
    expect(el.querySelector('.caption-title')?.textContent?.trim()).toBe('Hall Display');

    const chapters = el.querySelectorAll('.story-chapter') as NodeListOf<HTMLElement>;
    chapters[4].click(); // AI Vision & Security (6 screens)
    fixture.detectChanges();

    expect(chapters[4].classList.contains('is-active')).toBe(true);
    expect(chapters[4].querySelector('.chapter-title')?.textContent?.trim()).toBe(
      'AI Vision & Security'
    );
    expect(el.querySelectorAll('.screen-dash').length).toBe(6);
    expect(el.querySelector('.caption-title')?.textContent?.trim()).toBe('Zone Flow');
  });

  it('should hide screen controls for single-screen solutions like NPark', () => {
    const fixture = TestBed.createComponent(SolutionsShowcaseComponent);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const chapters = el.querySelectorAll('.story-chapter') as NodeListOf<HTMLElement>;
    chapters[1].click(); // NPark (1 screen)
    fixture.detectChanges();

    expect(el.querySelector('.screen-controls')).toBeNull();
  });

  it('should switch section copy to Arabic when language changes', () => {
    const fixture = TestBed.createComponent(SolutionsShowcaseComponent);
    const lang = TestBed.inject(LanguageService);
    lang.setLanguage('ar');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.section-headline')?.textContent).toContain('أنظمة حقيقية');
    expect(el.querySelector('.caption-title')?.textContent?.trim()).toBe('شاشة الصالة');

    lang.setLanguage('en');
    fixture.detectChanges();
  });
});
