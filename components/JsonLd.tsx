export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Ase',
  alternateName: ['VOXFLOW', 'Ase VOXFLOW'],
  url: 'https://ase-voxflow.netlify.app',
  description: 'Ase VOXFLOW is a workflow platform for African operations. A builder submits a structured vendor request; a distinct approver decides. The approval record is the product. Current demo is process-local. Production identity and durable storage remain fail-closed.',
  email: 'hello@ase.africa',
  founder: {
    '@type': 'Person',
    name: 'Oluwamayowa Adebola Logo',
    jobTitle: 'Founder',
    worksFor: { '@type': 'Organization', name: 'LOG_ON AI Solution Agency' },
    sameAs: 'https://github.com/Logonotobscurity',
  },
  address: { '@type': 'PostalAddress', addressCountry: 'NG', addressLocality: 'Lagos' },
};

export const softwareLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Ase VOXFLOW',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description: 'Workflow canvas with bounded execution, structured vendor onboarding intake, and a distinct-approver decision. The demo path uses ephemeral memory. Production identity, durable database, and external fulfilment are fail-closed until verified.',
  featureList: [
    'Structured vendor onboarding intake',
    'Distinct approver decision',
    'Visible workflow graph',
    'Bounded execution with pause at human approval',
    'Session switcher for two-actor demo',
  ],
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  creator: { '@type': 'Person', name: 'Oluwamayowa Adebola Logo' },
};
