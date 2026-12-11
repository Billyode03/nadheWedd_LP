// JSON-LD structured data, built from src/config/site.ts so it never drifts from the page.
// Only facts that are on the page: no address, ratings or reviews (none exist).
import { brand, seo, whatsapp, packages, faq, SITE_URL } from '../config/site';

/** 'Rp 1.199.000' → 1199000; ranges or "+ Rp …" return null (no single price). */
function idr(price: string): number | null {
  const m = price.match(/^Rp ([\d.]+)$/);
  return m ? Number(m[1].replace(/\./g, '')) : null;
}

export function buildSchema() {
  const url = `${SITE_URL}/`;
  const org = `${SITE_URL}/#organization`;

  const offers = packages.items.map((p) => ({
    '@type': 'Offer',
    name: `Paket ${p.name}`,
    description: [p.includes, ...p.items].filter(Boolean).join(', '),
    price: idr(p.price),
    priceCurrency: 'IDR',
    url: `${SITE_URL}/#paket`,
    availability: 'https://schema.org/InStock',
    seller: { '@id': org },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: brand.name,
        alternateName: `${brand.name} by ${brand.parent}`,
        url,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
        image: `${SITE_URL}${seo.ogImage}`,
        description: seo.description,
        slogan: brand.coreMessage,
        parentOrganization: { '@type': 'Organization', name: brand.parent, url: brand.parentUrl },
        areaServed: { '@type': 'Country', name: 'Indonesia' },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: `+${whatsapp.number}`,
          contactType: 'customer service',
          availableLanguage: ['id'],
          areaServed: 'ID',
        },
        ...(brand.sameAs.length ? { sameAs: brand.sameAs } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url,
        name: brand.name,
        description: seo.description,
        inLanguage: 'id-ID',
        publisher: { '@id': org },
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: seo.title,
        description: seo.description,
        inLanguage: 'id-ID',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': org },
        primaryImageOfPage: `${SITE_URL}${seo.ogImage}`,
      },
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/#service`,
        name: 'Undangan Digital, Buku Tamu QR & Web Album Pernikahan',
        serviceType: 'Wedding technology',
        provider: { '@id': org },
        areaServed: { '@type': 'Country', name: 'Indonesia' },
        url: `${SITE_URL}/#paket`,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: packages.eyebrow,
          itemListElement: offers,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: faq.items.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
}
