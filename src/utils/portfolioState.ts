import { DEFAULT_PORTFOLIO_DATA, type PortfolioData } from '../data/portfolioData';

export const PORTFOLIO_STORAGE_KEY = 'rakshan_hc_portfolio_v1';

/**
 * Validates and normalizes an external HTTP/HTTPS URL.
 * Rejects javascript:, data:, or malformed schemes to prevent unsafe href injection.
 */
export function sanitizeExternalUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) {
    return '';
  }
  if (/^(javascript|data|vbscript|file):/i.test(trimmed)) {
    return '';
  }
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

/**
 * Checks whether an email address is a placeholder example domain or configured real address.
 */
export function isPlaceholderEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  return !normalized || normalized.endsWith('@example.com') || normalized === 'your.email@example.com';
}

/**
 * Builds a clean, safe mailto: URI from an email string and optional subject.
 */
export function buildMailtoHref(email: string, subject?: string): string {
  const cleanEmail = email.trim().replace(/[\r\n]/g, '');
  if (!cleanEmail || !cleanEmail.includes('@')) {
    return 'mailto:';
  }
  if (subject && subject.trim()) {
    return `mailto:${cleanEmail}?subject=${encodeURIComponent(subject.trim())}`;
  }
  return `mailto:${cleanEmail}`;
}

/**
 * Deep-merges partial persisted portfolio data with defaults so newly added schema fields
 * never break existing saved data.
 */
export function mergePortfolioData(
  defaults: PortfolioData,
  overrides: Partial<PortfolioData> | null | undefined,
): PortfolioData {
  if (!overrides || typeof overrides !== 'object') {
    return defaults;
  }

  return {
    brandWordmark:
      typeof overrides.brandWordmark === 'string' && overrides.brandWordmark.trim()
        ? overrides.brandWordmark
        : defaults.brandWordmark,
    hero: {
      ...defaults.hero,
      ...(overrides.hero ?? {}),
    },
    about: {
      ...defaults.about,
      ...(overrides.about ?? {}),
      focusAreas: Array.isArray(overrides.about?.focusAreas)
        ? overrides.about.focusAreas
        : defaults.about.focusAreas,
    },
    education: Array.isArray(overrides.education) ? overrides.education : defaults.education,
    skills: Array.isArray(overrides.skills) ? overrides.skills : defaults.skills,
    projects: Array.isArray(overrides.projects)
      ? overrides.projects.map((proj, idx) => ({
          ...(defaults.projects[idx] ?? defaults.projects[0]),
          ...proj,
          technologies: Array.isArray(proj.technologies) ? proj.technologies : [],
        }))
      : defaults.projects,
    experience: {
      ...defaults.experience,
      ...(overrides.experience ?? {}),
      highlights: Array.isArray(overrides.experience?.highlights)
        ? overrides.experience.highlights
        : defaults.experience.highlights,
    },
    certifications: Array.isArray(overrides.certifications)
      ? overrides.certifications
      : defaults.certifications,
    resume: {
      ...defaults.resume,
      ...(overrides.resume ?? {}),
    },
    contact: {
      ...defaults.contact,
      ...(overrides.contact ?? {}),
    },
  };
}

export function loadPersistedPortfolio(): PortfolioData {
  if (typeof window === 'undefined') {
    return DEFAULT_PORTFOLIO_DATA;
  }
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PORTFOLIO_DATA;
    }
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return mergePortfolioData(DEFAULT_PORTFOLIO_DATA, parsed);
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export function savePersistedPortfolio(data: PortfolioData): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearPersistedPortfolio(): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.removeItem(PORTFOLIO_STORAGE_KEY);
  } catch {
    // Ignore storage errors cleanly
  }
}
