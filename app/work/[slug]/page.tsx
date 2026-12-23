import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkProjectPage } from "@/components/work-project-page";
import { getWorkProject, workProjects } from "@/data/work-projects";

type WorkDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return workProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getWorkProject(slug);

  if (!project) {
    notFound();
  }

  const pathname = `/work/${project.slug}`;

  return {
    title: project.metaTitle,
    description: project.shortDescription,
    alternates: {
      canonical: pathname,
    },
    openGraph: {
      type: "website",
      url: pathname,
      siteName: "Falah Tech",
      title: project.metaTitle,
      description: project.shortDescription,
      locale: "en_US",
    },
    twitter: {
      card: "summary",
      title: project.metaTitle,
      description: project.shortDescription,
    },
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const project = getWorkProject(slug);

  if (!project) {
    notFound();
  }

  return <WorkProjectPage project={project} />;
}
