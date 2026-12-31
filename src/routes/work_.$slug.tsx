import { createFileRoute, Link } from "@tanstack/react-router";
import { canonicalLink } from "@/lib/seo";
import { work } from "@/content/cravent";
import { ProjectCaseStudyPage } from "@/components/work/ProjectCaseStudyPage";

export const Route = createFileRoute("/work_/$slug")({
  head: ({ params }) => {
    const cleanSlug = params.slug.replace(/-bizdev/, "-business-dev");
    const project =
      work.find((p) => p.slug === cleanSlug) ||
      work.find((p) =>
        p.slug.startsWith(cleanSlug.replace(/-branding|-tech|-business-dev|-marketing/, "")),
      );
    const title = project
      ? `${project.name} (${project.domain}) | Cravent Portfolio`
      : "Project | Cravent Portfolio";
    const description = project?.description ?? project?.focus ?? "";
    return {
      links: [canonicalLink(`/work/${params.slug}`)],
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website"},
        { name: "twitter:card", content: "summary_large_image"},
      ],
    };
  },
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { slug } = Route.useParams();
  const cleanSlug = slug.replace(/-bizdev/, "-business-dev");
  const project =
    work.find((p) => p.slug === cleanSlug) ||
    work.find((p) =>
      p.slug.startsWith(cleanSlug.replace(/-branding|-tech|-business-dev|-marketing/, "")),
    );

  if (!project) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-[#F0F0F0] px-5 text-[#05121F]">
        <div className="max-w-md border border-[#05121F]/14 bg-white p-10 text-center">
          <h1 className="font-display text-3xl font-bold tracking-[-0.03em]">Project not found</h1>
          <p className="mt-3 text-sm text-[#05121F]/70">
            The project you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            to="/work"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center bg-[#004CE0] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#111B4B]"
          >
            ← Back to work
          </Link>
        </div>
      </section>
    );
  }

  const allBrandVersions = work.filter(
    (p) => p.name.toLowerCase() === project.name.toLowerCase(),
  );
  const otherDomainVersions = allBrandVersions.filter((p) => p.slug !== project.slug);

  return (
    <ProjectCaseStudyPage
      project={project}
      allBrandVersions={allBrandVersions}
      otherDomainVersions={otherDomainVersions}
    />
  );
}
