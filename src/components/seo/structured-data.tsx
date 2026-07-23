import React from 'react'

export function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://website-five-eta-uhuvfiu3gp.vercel.app/#organization",
        "name": "ELION Studio",
        "url": "https://website-five-eta-uhuvfiu3gp.vercel.app",
        "logo": "https://website-five-eta-uhuvfiu3gp.vercel.app/elion-simbolo.svg",
        "sameAs": [
          "https://github.com/elion",
          "https://instagram.com/elion.studio"
        ],
        "description": "Agência de Automação e Inteligência Artificial especializada na criação de websites premium Next.js 16, agentes de IA nativa no WhatsApp e sistemas de CRM."
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://website-five-eta-uhuvfiu3gp.vercel.app/#localbusiness",
        "name": "ELION Studio — Automação & Inteligência Artificial",
        "image": "https://website-five-eta-uhuvfiu3gp.vercel.app/elion-simbolo.svg",
        "priceRange": "€€€",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Trofa",
          "addressCountry": "PT"
        },
        "telephone": "+351910000000"
      },
      {
        "@type": "WebSite",
        "@id": "https://website-five-eta-uhuvfiu3gp.vercel.app/#website",
        "url": "https://website-five-eta-uhuvfiu3gp.vercel.app",
        "name": "ELION Studio — IA com Alma Humana",
        "publisher": {
          "@id": "https://website-five-eta-uhuvfiu3gp.vercel.app/#organization"
        },
        "inLanguage": ["pt-PT", "en-US"]
      },
      {
        "@type": "Service",
        "name": "Criação de Websites & Agentes de IA Nativa",
        "serviceType": "Web Development & AI Automation",
        "provider": {
          "@id": "https://website-five-eta-uhuvfiu3gp.vercel.app/#organization"
        },
        "areaServed": "Portugal, Europa, Internacional",
        "description": "Desenvolvimento de identidades digitais com Next.js 16, agentes de atendimento automático no WhatsApp e fluxos n8n integrados com Google Workspace."
      }
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
