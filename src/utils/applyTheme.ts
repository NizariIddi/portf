import type { ThemeData } from '../store/portfolioStore';

// HSL-based color generation from a single hue
function hslHex(h: number, s: number, l: number): string {
  const a = s / 100;
  const b = l / 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = b - a * Math.min(b, 1 - b) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
    : { r: 99, g: 102, b: 241 };
}

export function applyTheme(theme: ThemeData): void {
  const root = document.documentElement;
  const h = theme.primaryHue;
  const ah = theme.accentHue;

  // Generate a full primary palette from the hue
  root.style.setProperty('--color-primary-50', hslHex(h, 100, 95));
  root.style.setProperty('--color-primary-100', hslHex(h, 95, 90));
  root.style.setProperty('--color-primary-200', hslHex(h, 90, 83));
  root.style.setProperty('--color-primary-300', hslHex(h, 85, 75));
  root.style.setProperty('--color-primary-400', hslHex(h, 80, 68));
  root.style.setProperty('--color-primary-500', hslHex(h, 72, 58));
  root.style.setProperty('--color-primary-600', hslHex(h, 67, 50));
  root.style.setProperty('--color-primary-700', hslHex(h, 62, 42));
  root.style.setProperty('--color-primary-800', hslHex(h, 55, 35));
  root.style.setProperty('--color-primary-900', hslHex(h, 48, 30));

  // Accent palette
  root.style.setProperty('--color-accent-400', hslHex(ah, 90, 70));
  root.style.setProperty('--color-accent-500', hslHex(ah, 82, 55));
  root.style.setProperty('--color-accent-600', hslHex(ah, 78, 45));

  // Neon colors
  root.style.setProperty('--color-neon', hslHex(theme.neonHue, 80, 60));
  root.style.setProperty('--color-neon-purple', hslHex((h + 60) % 360, 75, 72));
  root.style.setProperty('--color-neon-pink', hslHex((h + 120) % 360, 80, 72));

  // Backgrounds
  root.style.setProperty('--color-dark-950', theme.bgDark);
  root.style.setProperty('--color-dark-900', theme.bgSurface);

  // Dynamic CSS overrides via a <style> tag
  const styleId = 'dynamic-theme-styles';
  let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = styleId;
    document.head.appendChild(styleEl);
  }

  const primaryRgb = hexToRgb(hslHex(h, 72, 58));
  const p5 = hslHex(h, 72, 58);
  const a5 = hslHex(ah, 82, 55);

  styleEl.textContent = `
    body { background-color: ${theme.bgDark}; }

    ::selection { background-color: rgba(${primaryRgb.r}, ${primaryRgb.g}, ${primaryRgb.b}, 0.4); }

    ::-webkit-scrollbar-track { background: ${theme.bgSurface}; }
    ::-webkit-scrollbar-thumb { background: linear-gradient(180deg, ${theme.scrollbarFrom}, ${theme.scrollbarTo}); }

    .text-gradient {
      background: linear-gradient(135deg, ${theme.textGradientFrom}, ${theme.textGradientVia}, ${theme.textGradientTo}) !important;
      -webkit-background-clip: text !important;
      -webkit-text-fill-color: transparent !important;
      background-clip: text !important;
    }

    .text-gradient-warm {
      background: linear-gradient(135deg, ${hslHex((h + 120) % 360, 80, 72)}, ${hslHex((h + 60) % 360, 75, 72)}, ${p5}) !important;
      -webkit-background-clip: text !important;
      -webkit-text-fill-color: transparent !important;
      background-clip: text !important;
    }

    .border-gradient { border-image: linear-gradient(135deg, ${p5}, ${a5}) 1; }

    .bg-grid {
      background-image:
        linear-gradient(rgba(${primaryRgb.r}, ${primaryRgb.g}, ${primaryRgb.b}, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(${primaryRgb.r}, ${primaryRgb.g}, ${primaryRgb.b}, 0.03) 1px, transparent 1px) !important;
    }

    .bg-dots {
      background-image: radial-gradient(rgba(${primaryRgb.r}, ${primaryRgb.g}, ${primaryRgb.b}, 0.15) 1px, transparent 1px) !important;
    }

    .glow-box {
      box-shadow: 0 0 40px rgba(${primaryRgb.r}, ${primaryRgb.g}, ${primaryRgb.b}, 0.15), 0 0 80px rgba(${primaryRgb.r}, ${primaryRgb.g}, ${primaryRgb.b}, 0.05) !important;
    }

    .hover-glow:hover {
      box-shadow: 0 0 60px rgba(${primaryRgb.r}, ${primaryRgb.g}, ${primaryRgb.b}, 0.3), 0 0 120px rgba(${primaryRgb.r}, ${primaryRgb.g}, ${primaryRgb.b}, 0.1) !important;
    }

    input[type="range"]::-webkit-slider-thumb { background: linear-gradient(135deg, ${p5}, ${a5}) !important; }
    input[type="range"]::-moz-range-thumb { background: linear-gradient(135deg, ${p5}, ${a5}) !important; }
  `;
}
