import StudioClient from '../../studio-client';

export default function SectionPage({ params }) {
  return <StudioClient initialSection={params.slug} />;
}

