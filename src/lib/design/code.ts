import { colorValue, defaultMode, kebab, type StyleSource } from "./tokens";

function luminance(hex: string) {
  const h = hex.replace("#", "").slice(0, 6);
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

/** Escolhe a cor de ação pelo papel declarado no tokens.json. */
export function actionColor(src: StyleSource) {
  const c = src.tokens.colors;
  return (
    c.find((x) => /a[cç][aã]o|action/i.test(x.role)) ??
    c.find((x) => /accent|primary|brand/i.test(x.name)) ??
    c[2]
  );
}

export function toReactButton(src: StyleSource): string {
  const mode = defaultMode(src);
  const act = actionColor(src);
  const bg = colorValue(act, mode);
  const candidates = src.tokens.colors.map((c) => ({
    name: kebab(c.name),
    v: colorValue(c, mode),
  }));
  const fg = candidates
    .filter((c) => c.name !== kebab(act.name))
    .sort((a, b) => contrast(b.v, bg) - contrast(a.v, bg))[0];
  const radius = Object.keys(src.tokens.radius)[0];
  const shadow = Object.entries(src.tokens.shadows).find(
    ([, v]) => v !== "none",
  )?.[0];
  const dur = Object.keys(src.tokens.motion.durations)[0];
  return `// Button.tsx — estilo ${src.name} (gerado pelo DesignVault a partir do tokens.json)
import type { ButtonHTMLAttributes } from "react";
import "./button.css";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" };

export function Button({ variant = "primary", className = "", ...props }: Props) {
  return <button className={\`btn btn--\${variant} \${className}\`} {...props} />;
}

/* button.css — usa só variáveis do theme.css */
.btn {
  font-family: var(--font-body);
  font-weight: 600;
  min-height: 44px;
  padding: 0 var(--space-4);
  border-radius: var(--radius-${kebab(radius)});
  border: 1px solid transparent;
  cursor: pointer;
  transition: transform var(--duration-${kebab(dur)}) var(--ease), filter var(--duration-${kebab(dur)}) var(--ease);
}
.btn--primary {
  background: var(--color-${kebab(act.name)});
  color: var(--color-${fg.name}); /* contraste ${contrast(fg.v, bg).toFixed(1)}:1 */${shadow ? `\n  box-shadow: var(--shadow-${kebab(shadow)});` : ""}
}
.btn--secondary {
  background: transparent;
  color: var(--color-${fg.name === kebab(act.name) ? candidates[1].name : candidates.sort((a, b) => contrast(b.v, colorValue(src.tokens.colors[0], mode)) - contrast(a.v, colorValue(src.tokens.colors[0], mode)))[0].name});
  border-color: currentColor;
}
.btn:hover { filter: brightness(1.06); }
.btn:active { transform: translateY(1px); }
.btn:focus-visible { outline: 2px solid var(--color-${kebab(act.name)}); outline-offset: 3px; }
.btn:disabled { opacity: .5; cursor: not-allowed; }
`;
}
