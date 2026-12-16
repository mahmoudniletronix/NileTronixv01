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

  it('should render all 5 chapters with Q-Control active initially and show screen controls', () => {
    const fixture = TestBed.createComponent(SolutionsShowcaseComponent);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const chapters = el.querySelectorAll('.story-chapter');

    expect(chapters.length).toBe(5);
    expect(chapters[0].classList.contains('is-active')).toBe(true);
    expect(chapters[0].querySelector('.chapter-title')?.textContent?.trim()).toBe('Q-Control');
    expect(el.querySelector('.screen-controls')).toBeTruthy();
  });

  it('should switch to AI Vision & Security and cycle its 6 screens via next/prev arrows', () => {
    const fixture = TestBed.createComponent(SolutionsShowcaseComponent);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const chapters = el.querySelectorAll('.story-chapter') as NodeListOf<HTMLElement>;
    chapters[4].click(); // AI Vision & Security (6 screens)
    fixture.detectChanges();

    expect(chapters[4].classList.contains('is-active')).toBe(true);
    expect(chapters[4].querySelector('.chapter-title')?.textContent?.trim()).toBe(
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
    expect(el.querySelector('.caption-title')?.textContent?.trim()).toBe('شاشة الصالة');

    lang.setLanguage('en');
    fixture.detectChanges();
  });

  it('should render the 3-item Center-Focus Depth Stage with active front and prev/next behind', () => {
    const fixture = TestBed.createComponent(SolutionsShowcaseComponent);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const plates = el.querySelectorAll('.deck-plate') as NodeListOf<HTMLElement>;

    expect(plates.length).toBe(5);
    expect(plates[0].classList.contains('is-active')).toBe(true);
    expect(plates[1].classList.contains('is-next')).toBe(true);
    expect(plates[4].classList.contains('is-prev')).toBe(true);
    expect(plates[2].classList.contains('is-hidden-right')).toBe(true);
    expect(plates[3].classList.contains('is-hidden-left')).toBe(true);
    expect(el.querySelector('.deck-counter')?.textContent?.trim()).toBe('01 / 05');

    // Advance via next solution button
    const nextSolutionBtn = el.querySelector('.deck-nav-next') as HTMLButtonElement;
    nextSolutionBtn.click();
    fixture.detectChanges();

    expect(plates[1].classList.contains('is-active')).toBe(true);
    expect(plates[0].classList.contains('is-prev')).toBe(true);
    expect(plates[2].classList.contains('is-next')).toBe(true);
    expect(el.querySelector('.deck-counter')?.textContent?.trim()).toBe('02 / 05');

    // Clicking the peeking next plate advances forward
    plates[2].click();
    fixture.detectChanges();

    expect(plates[2].classList.contains('is-active')).toBe(true);
    expect(plates[1].classList.contains('is-prev')).toBe(true);
    expect(plates[3].classList.contains('is-next')).toBe(true);
    expect(el.querySelector('.deck-counter')?.textContent?.trim()).toBe('03 / 05');

    // Clicking the peeking previous plate moves backward
    plates[1].click();
    fixture.detectChanges();

    expect(plates[1].classList.contains('is-active')).toBe(true);
    expect(el.querySelector('.deck-counter')?.textContent?.trim()).toBe('02 / 05');

    // Jumping directly via quick index tab
    const tabs = el.querySelectorAll('.deck-tab') as NodeListOf<HTMLButtonElement>;
    tabs[4].click();
    fixture.detectChanges();

    expect(plates[4].classList.contains('is-active')).toBe(true);
    expect(plates[0].classList.contains('is-next')).toBe(true);
    expect(plates[3].classList.contains('is-prev')).toBe(true);
    expect(el.querySelector('.deck-counter')?.textContent?.trim()).toBe('05 / 05');
  });

  it('should switch screenshots via clickable dots inside the active plate without changing solution', () => {
    const fixture = TestBed.createComponent(SolutionsShowcaseComponent);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const activePlate = el.querySelector('.deck-plate.is-active') as HTMLElement;
    expect(activePlate.querySelector('.deck-screen-title')?.textContent?.trim()).toBe(
      'Hall Display',
    );

    const screenDots = activePlate.querySelectorAll(
      '.deck-screen-dot-btn',
    ) as NodeListOf<HTMLButtonElement>;
    expect(screenDots.length).toBe(3);

    screenDots[1].click();
    fixture.detectChanges();

    expect(el.querySelector('.deck-counter')?.textContent?.trim()).toBe('01 / 05');
    expect(activePlate.querySelector('.deck-screen-title')?.textContent?.trim()).toBe(
      'Window Display',
    );
    expect(screenDots[1].classList.contains('is-active')).toBe(true);
  });
});
