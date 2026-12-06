import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LaunchSection, type InternshipTrackId } from '@/components/motion-console';
import { Footer } from '@/components/footer';

const TRACK_CONFIG: Record<
  InternshipTrackId,
  {
    title: string;
    roleName: string;
    description: string;
    image: string;
    imageAlt: string;
  }
> = {
  sde: {
    title: 'Software Development Engineer (SDE) — Valoria Genesis Internship',
    roleName: 'Software Development Engineer',
    description:
      'Apply for the Software Development Engineer (SDE) internship track under Valoria Genesis. Build high-performance algorithms, distributed systems, and production architectures.',
    image: '/careers/sde.jpg',
    imageAlt: 'Valoriatech/Careers/SDE — Software Development Engineer',
  },
  'ai-pe': {
    title: 'AI Product Engineer (AI PE) — Valoria Genesis Internship',
    roleName: 'AI Product Engineer',
    description:
      'Apply for the AI Product Engineer (AI PE) internship track under Valoria Genesis. Engineer full-stack AI workflows, RAG pipelines, and intelligent enterprise automation.',
    image: '/careers/ai-pe.jpg',
    imageAlt: 'Valoriatech/Careers/AI-Product-Engineer — AI Product Engineer',
  },
  salesforce: {
    title: 'Salesforce Developer — Valoria Genesis Internship',
    roleName: 'Salesforce Developer',
    description:
      'Apply for the Salesforce Developer internship track under Valoria Genesis. Architect Apex triggers, Lightning Web Components, and enterprise CRM workflows.',
    image: '/careers/salesforce.jpg',
    imageAlt: 'Valoriatech/Careers/Salesforce-Developer — Salesforce Developer',
  },
};

function isValidTrack(track: string): track is InternshipTrackId {
  return track === 'sde' || track === 'ai-pe' || track === 'salesforce';
}

export function generateStaticParams() {
  return [{ track: 'sde' }, { track: 'ai-pe' }, { track: 'salesforce' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ track: string }>;
}): Promise<Metadata> {
  const { track } = await params;
  if (!isValidTrack(track)) {
    return { title: 'Internship Track Not Found — Valoria Tech' };
  }

  const config = TRACK_CONFIG[track];
  const url = `https://valoriatech.page/internship/${track}`;

  return {
    metadataBase: new URL('https://valoriatech.page'),
    title: config.title,
    description: config.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: config.title,
      description: config.description,
      url,
      siteName: 'Valoria Technology',
      type: 'website',
      images: [
        {
          url: config.image,
          width: 1376,
          height: 768,
          alt: config.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: config.title,
      description: config.description,
      images: [config.image],
    },
  };
}

export default async function InternshipTrackPage({
  params,
}: {
  params: Promise<{ track: string }>;
}) {
  const { track } = await params;
  if (!isValidTrack(track)) {
    notFound();
  }

  return (
    <main className="flex-1 flex flex-col w-full min-h-screen bg-black">
      <LaunchSection defaultTab={track} standalone />
      <Footer />
    </main>
  );
}
