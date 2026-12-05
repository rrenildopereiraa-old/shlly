import { DISPLAY_STYLE } from "@/lib/fonts.ts";

/** The path of shlly's mark, for the places that draw it outside React's DOM: icons and the OG image. */
export const LOGO_PATH =
  "m0 24c0 6.6274 5.37258 12 12 12v-12c0 6.6274 5.3726 12 12 12v-12c0 6.6274 5.3726 12 12 12s12-5.3726 12-12-5.3726-12-12-12-12 5.3726-12 12v-12c-6.6274 0-12 5.3726-12 12v-12c-6.62742 0-12 5.3726-12 12z";

/** shlly's mark: three bars that round into a circle, in the text color. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true" className={className}>
      <path d={LOGO_PATH} />
    </svg>
  );
}

/** The mark and the name. The name hides below `md`. */
export function Logo() {
  return (
    <span className="d:f ai:c g:2 fs:0 us:none">
      <LogoMark className="d:b w:6 h:6 c:brand" />
      <span className="d:none @md:d:b fs:lg fw:700 lh:1 c:label" style={DISPLAY_STYLE}>
        shlly
      </span>
    </span>
  );
}
