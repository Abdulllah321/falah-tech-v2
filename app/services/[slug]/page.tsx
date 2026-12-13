import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/landing-page";
import { servicePages } from "@/data/landing-pages";
import { createLandingMetadata } from "@/lib/page-metadata";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = servicePages.find((service) => service.slug === slug);

  if (!page) {
    notFound();
  }

  return createLandingMetadata(page, `/services/${page.slug}`);
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const page = servicePages.find((service) => service.slug === slug);

  if (!page) {
    notFound();
  }

  return <LandingPage page={page} />;
}
