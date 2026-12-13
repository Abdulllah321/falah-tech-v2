import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/landing-page";
import { industryPages } from "@/data/landing-pages";
import { createLandingMetadata } from "@/lib/page-metadata";

type IndustryPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return industryPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = industryPages.find((industry) => industry.slug === slug);

  if (!page) {
    notFound();
  }

  return createLandingMetadata(page, `/industries/${page.slug}`);
}

export default async function IndustryPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const page = industryPages.find((industry) => industry.slug === slug);

  if (!page) {
    notFound();
  }

  return <LandingPage page={page} />;
}
