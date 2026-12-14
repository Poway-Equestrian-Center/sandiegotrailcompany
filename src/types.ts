/** Shared prop types for the widget components (ported from AstroWind's src/types.d.ts, trimmed to what is used). */

export interface ImageProps {
  src: string;
  alt?: string;
}

export interface CallToAction {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'link';
  text?: string;
  icon?: string;
  href?: string;
  target?: string;
  type?: 'button' | 'submit' | 'reset';
  class?: string;
}

export interface Item {
  title?: string;
  description?: string;
  icon?: string;
  callToAction?: CallToAction;
  classes?: Record<string, string>;
}

export interface Widget {
  id?: string;
  isDark?: boolean;
  bg?: string;
  classes?: Record<string, string | Record<string, string>>;
}

export interface Headline {
  title?: string;
  subtitle?: string;
  tagline?: string;
  classes?: Record<string, string>;
}
