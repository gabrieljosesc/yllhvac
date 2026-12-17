/**
 * The YLL HVAC mark from the client's brand: a blue snowflake and a red flame
 * over a steel-and-blue swoosh. One source of truth, rendered by the Logo
 * component, the favicon and the Open Graph image.
 */
export const LOGO_MARK_VIEWBOX = "0 0 128 100";

const snowflakeArm = `
  <line x1="0" y1="0" x2="0" y2="-25" />
  <path d="M-6 -17.5 L0 -12 L6 -17.5" />
  <path d="M-4.5 -24 L0 -19.5 L4.5 -24" />`;

export const LOGO_MARK_INNER = `
  <defs>
    <linearGradient id="ylm-blue" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6cc0ff" />
      <stop offset="0.55" stop-color="#1e82f0" />
      <stop offset="1" stop-color="#0a4fc6" />
    </linearGradient>
    <linearGradient id="ylm-red" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ff6a52" />
      <stop offset="0.6" stop-color="#e3261b" />
      <stop offset="1" stop-color="#9c0d0d" />
    </linearGradient>
    <linearGradient id="ylm-red-in" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffd0a8" />
      <stop offset="1" stop-color="#ff7a3c" />
    </linearGradient>
    <linearGradient id="ylm-steel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8a95a5" />
      <stop offset="0.5" stop-color="#eef1f5" />
      <stop offset="1" stop-color="#8a95a5" />
    </linearGradient>
  </defs>
  <g transform="translate(42 40)" fill="none" stroke="url(#ylm-blue)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    ${[0, 60, 120, 180, 240, 300].map((a) => `<g transform="rotate(${a})">${snowflakeArm}</g>`).join("")}
    <circle cx="0" cy="0" r="3.2" fill="url(#ylm-blue)" stroke="none" />
  </g>
  <path d="M88 4 C 91 17, 106 24, 106 41 C 106 54, 97.5 63, 88 63 C 78 63, 70 54, 70 42 C 70 33, 74.5 27, 78 22 C 78 29, 81 33, 85 33 C 83.5 24, 84 14, 88 4 Z" fill="url(#ylm-red)" />
  <path d="M88 33 C 90 39, 97 42, 97 49 C 97 54.5, 93 58.5, 88 58.5 C 83 58.5, 79 54.5, 79 49 C 79 45, 81 42, 83 39.5 C 83 42.5, 85 44.5, 87 44.5 C 86 40.5, 86 37, 88 33 Z" fill="url(#ylm-red-in)" />
  <path d="M6 80 C 36 58, 92 58, 122 80" fill="none" stroke="url(#ylm-steel)" stroke-width="4.5" stroke-linecap="round" />
  <path d="M12 89 C 40 69, 88 69, 116 89" fill="none" stroke="url(#ylm-blue)" stroke-width="4.5" stroke-linecap="round" />
`;

export function logoMarkSvg(extraAttrs = ""): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_MARK_VIEWBOX}" ${extraAttrs}>${LOGO_MARK_INNER}</svg>`;
}
