// Font stacks over the faces loaded in `app/globals.css`.

/** The interface face: Hanken Grotesk. */
export const SANS = '"Hanken Grotesk Variable", system-ui, sans-serif';

/** The wordmark and headings: Hanken Grotesk, set tight. */
export const DISPLAY_STYLE = {
  fontFamily: SANS,
  letterSpacing: "-0.035em",
} as const;

/** Code, flags and labels in the docs: Geist Mono. */
export const MONO_STYLE = {
  fontFamily: '"Geist Mono Variable", ui-monospace, monospace',
} as const;
