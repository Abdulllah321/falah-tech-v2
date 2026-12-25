import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkProjectPage } from "@/components/work-project-page";
import { getWorkProject, workProjects } from "@/data/work-projects";
import { DEFAULT_OG_IMAGE, SITE_NAME, buildSocialMeta } from "@/lib/seo";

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
  const cleanTitle = project.metaTitle.replace(/\s*\|\s*Falah Tech$/i, "");
  const ogImage =
    project.introVideo?.posterSrc ??
    project.gallery?.[0]?.src ??
    DEFAULT_OG_IMAGE;

  return {
    title: cleanTitle,
    description: project.shortDescription,
    keywords: [
      project.title,
      project.kicker,
      project.category,
      ...project.tags,
      SITE_NAME,
    ],
    ...buildSocialMeta({
      title: `${cleanTitle} | ${SITE_NAME}`,
      description: project.shortDescription,
      pathname,
      image: ogImage,
      imageAlt: `${project.title} — ${project.kicker} by ${SITE_NAME}`,
    }),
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
