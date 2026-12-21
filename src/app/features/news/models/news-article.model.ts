import { LocalizedText } from '../../solutions/models/solution.model';

export interface NewsImage {
  readonly src: string;
  readonly alt: LocalizedText;
  readonly width: number;
  readonly height: number;
}

export interface NewsBulletItem {
  readonly lead?: LocalizedText;
  readonly text: LocalizedText;
}

export interface NewsFaqItem {
  readonly question: LocalizedText;
  readonly answer: LocalizedText;
}

export interface NewsSection {
  readonly id: string;
  readonly heading: LocalizedText;
  readonly paragraphs?: readonly LocalizedText[];
  readonly boldLeadParagraph?: {
    readonly lead: LocalizedText;
    readonly text: LocalizedText;
  };
  readonly bullets?: readonly NewsBulletItem[];
  readonly afterBulletsParagraphs?: readonly LocalizedText[];
  readonly faqItems?: readonly NewsFaqItem[];
  readonly images?: readonly NewsImage[];
}

export interface NewsClosingLine {
  readonly before: LocalizedText;
  readonly linkText: LocalizedText;
  readonly after: LocalizedText;
  readonly route: string;
}

export interface NewsArticle {
  readonly slug: string;
  readonly publishedAt: string;
  readonly readingTimeMinutes: number;
  readonly category: LocalizedText;
  readonly seoTitle: LocalizedText;
  readonly seoDescription: LocalizedText;
  readonly title: LocalizedText;
  readonly excerpt: LocalizedText;
  readonly cover: {
    readonly ar: string;
    readonly en: string;
    readonly alt: LocalizedText;
    readonly width: number;
    readonly height: number;
  };
  readonly intro: LocalizedText;
  readonly introImage?: NewsImage;
  readonly sections: readonly NewsSection[];
  readonly closingLine: NewsClosingLine;
  readonly whatsappMessage: LocalizedText;
}
