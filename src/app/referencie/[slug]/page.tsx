import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ChallengesBlock } from "@/components/ui/ChallengesBlock";
import { ProjectGallery } from "@/components/ui/ProjectGallery";

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-lg">
          <Image
            src={project.imagePath}
            alt={project.title}
            width={1200}
            height={800}
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 672px"
            unoptimized
          />
        </div>
        <h1 className="mb-8 text-3xl font-bold text-brand-primary md:text-4xl">
          {project.title}
        </h1>

        <section className="mb-8">
          <h2 className="mb-4 text-xl font-semibold text-foreground">
            Detaily realizácie
          </h2>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-md border bg-muted px-2.5 py-0.5 text-sm">
              <strong>Klient:</strong> {project.client}
            </span>
            <span className="rounded-md border bg-muted px-2.5 py-0.5 text-sm">
              <strong>Rok:</strong> {project.year}
            </span>
            <span className="rounded-md border bg-muted px-2.5 py-0.5 text-sm">
              <strong>Kategória:</strong> {project.category}
            </span>
          </div>
        </section>

        <section className="mb-8">
          <p className="text-lg text-muted-foreground leading-relaxed">
            {project.description}
          </p>
        </section>

        {project.longDescription && (
          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">
              Detail projektu
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {project.longDescription}
            </p>
          </section>
        )}

        {project.scope && project.scope.length > 0 && (
          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">
              Rozsah prác
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
              {project.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {project.specs && (
          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">
              Špecifikácie
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.specs.area && (
                <div className="rounded-lg border bg-muted/50 p-4">
                  <p className="text-sm font-medium text-muted-foreground">
                    Plocha
                  </p>
                  <p className="text-lg font-semibold text-foreground">
                    {project.specs.area}
                  </p>
                </div>
              )}
              {project.specs.duration && (
                <div className="rounded-lg border bg-muted/50 p-4">
                  <p className="text-sm font-medium text-muted-foreground">
                    Trvanie
                  </p>
                  <p className="text-lg font-semibold text-foreground">
                    {project.specs.duration}
                  </p>
                </div>
              )}
              {project.specs.buildings !== undefined && (
                <div className="rounded-lg border bg-muted/50 p-4">
                  <p className="text-sm font-medium text-muted-foreground">
                    Počet budov
                  </p>
                  <p className="text-lg font-semibold text-foreground">
                    {project.specs.buildings}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {project.images && project.images.length > 0 && (
          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">
              Galéria projektu
            </h2>
            <ProjectGallery
              images={project.images}
              projectTitle={project.title}
            />
          </section>
        )}

        {project.challenges && project.challenges.length > 0 && (
          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">
              Výzvy a riešenia
            </h2>
            <ChallengesBlock challenges={project.challenges} />
          </section>
        )}

        <Button asChild variant="outline">
          <Link href="/referencie">Späť na všetky referencie</Link>
        </Button>
      </div>
    </main>
  );
}
