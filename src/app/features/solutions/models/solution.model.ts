export type SolutionSlug =
  | 'queue-management'
  | 'parking-management'
  | 'customer-feedback'
  | 'traffic-management'
  | 'security-low-current';

export interface LocalizedText {
  readonly en: string;
  readonly ar: string;
}

export interface SolutionScreenshot {
  readonly id: string;
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: LocalizedText;
  readonly caption: LocalizedText;
  readonly addressBar: string;
}

export interface SolutionSpecItem {
  readonly label: LocalizedText;
  readonly value: LocalizedText;
}

export interface SolutionArchitectureStep {
  readonly phase: LocalizedText;
  readonly title: LocalizedText;
  readonly detail: LocalizedText;
}

export interface SolutionHardwareLink {
  readonly code: string;
  readonly name: LocalizedText;
  readonly role: LocalizedText;
}

export interface SolutionFaqItem {
  readonly question: LocalizedText;
  readonly answer: LocalizedText;
}

export interface SolutionItem {
  readonly slug: SolutionSlug;
  readonly route: string;
  readonly productCode: LocalizedText;
  readonly navLabel: LocalizedText;
  readonly title: LocalizedText;
  readonly valueStatement: LocalizedText;
  readonly capabilities: readonly LocalizedText[];
  readonly specs: readonly SolutionSpecItem[];
  readonly architectureSteps: readonly SolutionArchitectureStep[];
  readonly hardwareEcosystem: readonly SolutionHardwareLink[];
  readonly sectors: readonly LocalizedText[];
  readonly screenshots: readonly SolutionScreenshot[];
  readonly faq?: readonly SolutionFaqItem[];
}

export interface SolutionsSectionCopy {
  readonly eyebrow: LocalizedText;
  readonly headline: LocalizedText;
  readonly supportingText: LocalizedText;
  readonly exploreCta: LocalizedText;
  readonly prevScreenshot: LocalizedText;
  readonly nextScreenshot: LocalizedText;
  readonly openFullscreen: LocalizedText;
  readonly closeFullscreen: LocalizedText;
  readonly capabilitiesHeading: LocalizedText;
  readonly tablistLabel: LocalizedText;
  readonly galleryLabel: LocalizedText;
  readonly placeholderNotice: LocalizedText;
  readonly backToSolutions: LocalizedText;
}
