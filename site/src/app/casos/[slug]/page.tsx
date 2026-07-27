import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/case-study/CaseStudyView";
import { caseStudies, getCaseStudy } from "@/lib/data/case-studies";

interface CasePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) return {};

  return {
    title: `Caso de éxito: ${study.client}`,
    description: study.summary,
    alternates: {
      canonical: `/casos/${study.slug}`,
    },
    openGraph: {
      title: `Caso de éxito: ${study.client}`,
      description: study.summary,
    },
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) notFound();

  return <CaseStudyView study={study} />;
}
