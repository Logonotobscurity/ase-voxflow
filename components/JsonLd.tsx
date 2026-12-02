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
  alternateName: 'VOXFLOW',
  url: 'https://ase-voxflow.netlify.app',
  description: 'Visible workflow graphs and explicit human approvals for African operations. Demo path is process-local; production identity and durable storage remain fail-closed.',
  email: 'hello@ase.africa',
};

export const softwareLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Ase VOXFLOW',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description: 'Workflow canvas with bounded execution, distinct-approver decisions, and structured vendor onboarding intake. Current demo uses ephemeral memory.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};
