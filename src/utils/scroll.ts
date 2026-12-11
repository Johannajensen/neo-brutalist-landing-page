import { ScrollTrigger } from 'gsap/ScrollTrigger';

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function scrollToSection(hash: string) {
  if (!hash || hash === '#' || hash === '#hero') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const id = hash.startsWith('#') ? hash.slice(1) : hash;

  if (id === 'features') {
    const cinemaTrigger = ScrollTrigger.getById('one-take-cinema');
    if (cinemaTrigger) {
      const targetY = cinemaTrigger.start + (cinemaTrigger.end - cinemaTrigger.start) * 0.36;
      window.scrollTo({ top: Math.round(targetY), behavior: 'smooth' });
      return;
    }
  }

  const el = document.getElementById(id);
  if (!el) return;

  const top = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({
    top: Math.max(0, Math.round(top)),
    behavior: 'smooth',
  });
}

export function formatLocalTimeWithOffset(date: Date = new Date()): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  const offsetHours = -date.getTimezoneOffset() / 60;
  const sign = offsetHours >= 0 ? '+' : '-';
  const absOffset = Number.isInteger(offsetHours)
    ? String(Math.abs(offsetHours))
    : Math.abs(offsetHours).toFixed(1);
  return `${hh}:${mm}:${ss} UTC${sign}${absOffset}`;
}
