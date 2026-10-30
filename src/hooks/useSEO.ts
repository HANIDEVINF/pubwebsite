import { useEffect } from 'react';

export interface SEOProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogType?: 'website' | 'article' | 'profile' | 'business.business' | string;
  ogImage?: string;
  ogImageAlt?: string;
  keywords?: string[];
  noindex?: boolean;
  locale?: string;
  structuredData?: Record<string, any> | Array<Record<string, any>> | null;
}

/**
 * Helper to update or inject a meta element with given attribute and content.
 */
function setMetaTag(attributeName: 'name' | 'property', attributeValue: string, content: string | undefined | null) {
  if (typeof document === 'undefined') return;

  let element = document.querySelector<HTMLMetaElement>(`meta[${attributeName}="${attributeValue}"]`);

  if (!content) {
    if (element) {
      element.remove();
    }
    return;
  }

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attributeName, attributeValue);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

/**
 * Helper to update or inject canonical link tag.
 */
function setCanonicalUrl(url: string) {
  if (typeof document === 'undefined') return;

  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

/**
 * Helper to update or inject JSON-LD structured data script.
 */
function setStructuredData(data: Record<string, any> | Array<Record<string, any>> | null | undefined) {
  if (typeof document === 'undefined') return;

  const SCRIPT_ID = 'applet-seo-jsonld';
  let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;

  if (!data) {
    if (script) {
      script.remove();
    }
    return;
  }

  if (!script) {
    script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  try {
    script.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    console.error('Failed to serialize SEO structured data:', err);
  }
}

/**
 * Map app language codes (en, fr, ar) to canonical OpenGraph locale tags.
 */
function formatOGLocale(langCode?: string): string {
  switch (langCode) {
    case 'fr':
      return 'fr_FR';
    case 'ar':
      return 'ar_DZ';
    case 'en':
    default:
      return 'en_US';
  }
}

/**
 * Custom hook to dynamically manage document title, meta tags, OpenGraph cards,
 * Twitter cards, canonical link, and Schema.org structured data.
 */
export function useSEO({
  title,
  description,
  canonicalUrl,
  ogType = 'website',
  ogImage = 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
  ogImageAlt,
  keywords,
  noindex = false,
  locale = 'en',
  structuredData,
}: SEOProps) {
  useEffect(() => {
    // 1. Update Document Title
    document.title = title;

    // 2. Resolve Canonical URL
    const resolvedCanonical =
      canonicalUrl ||
      (typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}${window.location.hash}`
        : '');

    // 3. Update Standard Search Engine Meta Tags
    setMetaTag('name', 'description', description);
    if (keywords && keywords.length > 0) {
      setMetaTag('name', 'keywords', keywords.join(', '));
    }
    setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');

    // 4. Update OpenGraph Tags
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:url', resolvedCanonical);
    setMetaTag('property', 'og:site_name', 'GHENA SYSTEMS');
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:image:alt', ogImageAlt || title);
    setMetaTag('property', 'og:locale', formatOGLocale(locale));

    // 5. Update Twitter / X Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImage);
    setMetaTag('name', 'twitter:image:alt', ogImageAlt || title);

    // 6. Update Canonical Link
    if (resolvedCanonical) {
      setCanonicalUrl(resolvedCanonical);
    }

    // 7. Inject / Update Schema.org JSON-LD Structured Data
    if (structuredData) {
      setStructuredData(structuredData);
    } else {
      // Default high-authority ProfessionalService & SoftwareApplication schema
      const defaultSchema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ProfessionalService',
            '@id': `${resolvedCanonical}#organization`,
            name: 'GHENA SYSTEMS',
            legalName: 'Ghena Software & AI Systems Ltd.',
            url: resolvedCanonical,
            logo: ogImage,
            description,
            priceRange: '$$$$',
            knowsAbout: [
              'Enterprise Logiciel Development',
              'Autonomous AI Agents',
              'Omnichannel Voice Call AI',
              'Cloud Microservices',
              'ERP Integration',
            ],
            sameAs: [
              'https://github.com/chatwoot/chatwoot',
              'https://github.com/livekit/agents',
              'https://github.com/evolution-api/evolution-api',
            ],
          },
          {
            '@type': 'WebSite',
            '@id': `${resolvedCanonical}#website`,
            url: resolvedCanonical,
            name: 'GHENA SYSTEMS',
            description,
            inLanguage: locale,
          },
        ],
      };
      setStructuredData(defaultSchema);
    }
  }, [
    title,
    description,
    canonicalUrl,
    ogType,
    ogImage,
    ogImageAlt,
    keywords,
    noindex,
    locale,
    structuredData,
  ]);
}
