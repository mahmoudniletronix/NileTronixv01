import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LanguageService } from './core/i18n/language.service';
import { BackToTopComponent } from './layout/back-to-top/back-to-top.component';
import { FooterComponent } from './layout/footer/footer.component';
import { HeaderComponent } from './layout/header/header.component';
import { SocialFabComponent } from './layout/social-fab/social-fab.component';
import { WhatsappFabComponent } from './layout/whatsapp-fab/whatsapp-fab.component';

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    RouterLink,
    RouterOutlet,
    FooterComponent,
    WhatsappFabComponent,
    SocialFabComponent,
    BackToTopComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly document = inject(DOCUMENT);
  protected readonly content = inject(LanguageService).content;

  protected skipToMain(event: Event): void {
    event.preventDefault();
    const main = this.document.getElementById('main-content');
    if (main) {
      main.focus({ preventScroll: false });
      main.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
