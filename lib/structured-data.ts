import type { SubstackPost } from './substack'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://rizomatravessia.com'

export function getProfessionalServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Rizoma Travessia',
    description:
      'Esquizoanálise online para brasileiros em crise com o mundo e consigo mesmos.',
    url: siteUrl,
    provider: {
      '@type': 'Person',
      name: 'Flávia',
      jobTitle: 'Esquizoanalista',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Barcelona',
        addressCountry: 'ES',
      },
    },
    areaServed: 'Worldwide',
    availableLanguage: 'Portuguese',
    priceRange: '50 EUR/sessão',
  }
}

export function getPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Flávia',
    jobTitle: 'Esquizoanalista',
    description:
      'Filósofa, esquizoanalista e inventora de mundos possíveis. Atua em Barcelona com brasileiros no exterior.',
    url: `${siteUrl}/sobre`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Barcelona',
      addressCountry: 'ES',
    },
    worksFor: {
      '@type': 'Organization',
      name: 'Rizoma Travessia',
      url: siteUrl,
    },
  }
}

export function getServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Sessão Individual de Esquizoanálise',
    description:
      'Sessão individual de esquizoanálise online para brasileiros. 50 minutos, 50 EUR.',
    provider: {
      '@type': 'Person',
      name: 'Flávia',
      jobTitle: 'Esquizoanalista',
    },
    url: `${siteUrl}/servicos`,
    offers: {
      '@type': 'Offer',
      price: '50',
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
    },
    areaServed: 'Worldwide',
    availableLanguage: 'Portuguese',
  }
}

export function getBlogSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Blog — Rizoma Travessia',
    description:
      'Reflexões, cartografias e perguntas que deslocam. Conteúdo sobre esquizoanálise, identidade e modos de existir.',
    url: `${siteUrl}/blog`,
    author: {
      '@type': 'Person',
      name: 'Flávia',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Rizoma Travessia',
    },
  }
}

export function getArticleSchema(post: SubstackPost) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    author: {
      '@type': 'Person',
      name: 'Flávia',
    },
    datePublished: post.pubDate,
    publisher: {
      '@type': 'Organization',
      name: 'Rizoma Travessia',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/blog/${post.slug}`,
    },
  }
}
