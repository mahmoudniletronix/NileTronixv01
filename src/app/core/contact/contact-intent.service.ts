import { Injectable, signal } from '@angular/core';

export type ContactIntentMode = 'consultation' | 'demo';

export interface ContactIntent {
  readonly mode: ContactIntentMode;
  readonly topicId: string;
  readonly productName?: string;
}

@Injectable({ providedIn: 'root' })
export class ContactIntentService {
  readonly intent = signal<ContactIntent | null>(null);

  requestDemo(topicId: string, productName?: string): void {
    this.intent.set({
      mode: 'demo',
      topicId,
      productName,
    });
  }

  setConsultation(topicId?: string): void {
    if (!topicId) {
      this.intent.set(null);
      return;
    }
    this.intent.set({
      mode: 'consultation',
      topicId,
    });
  }

  clear(): void {
    this.intent.set(null);
  }
}
