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

  it('should render active chapters with NPark active initially and hide controls for single screen', () => {
    const fixture = TestBed.createComponent(SolutionsShowcaseComponent);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const chapters = el.querySelectorAll('.story-chapter');

    expect(chapters.length).toBe(2);
    expect(chapters[0].classList.contains('is-active')).toBe(true);
    expect(chapters[0].querySelector('.chapter-title')?.textContent?.trim()).toBe('NPark');
    expect(el.querySelector('.screen-controls')).toBeNull();
  });

  it('should switch to AI Vision & Security and cycle its 6 screens via next/prev arrows', () => {
    const fixture = TestBed.createComponent(SolutionsShowcaseComponent);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const chapters = el.querySelectorAll('.story-chapter') as NodeListOf<HTMLElement>;
    chapters[1].click(); // AI Vision & Security (6 screens)
    fixture.detectChanges();

    expect(chapters[1].classList.contains('is-active')).toBe(true);
    expect(chapters[1].querySelector('.chapter-title')?.textContent?.trim()).toBe(
      'AI Vision & Security'
    );
    expect(el.querySelectorAll('.screen-dash').length).toBe(6);
    expect(el.querySelector('.caption-title')?.textContent?.trim()).toBe('Zone Flow');

    const nextBtn = el.querySelector('.screen-arrow-next') as HTMLButtonElement;
    const prevBtn = el.querySelector('.screen-arrow-prev') as HTMLButtonElement;

    nextBtn.click();
    fixture.detectChanges();
    expect(el.querySelector('.caption-title')?.textContent?.trim()).toBe('Live Monitor');

    prevBtn.click();
    fixture.detectChanges();
    expect(el.querySelector('.caption-title')?.textContent?.trim()).toBe('Zone Flow');
  });

  it('should switch section copy to Arabic when language changes', () => {
    const fixture = TestBed.createComponent(SolutionsShowcaseComponent);
    const lang = TestBed.inject(LanguageService);
    lang.setLanguage('ar');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.section-headline')?.textContent).toContain('أنظمة حقيقية');
    expect(el.querySelector('.caption-title')?.textContent?.trim()).toBe('بوابة إدارة NPark');

    lang.setLanguage('en');
    fixture.detectChanges();
  });
});
