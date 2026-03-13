import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PROJECTS } from "@/lib/data";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ImageIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Referencie | Colorplus",
  description:
    "Prehľad našich realizovaných B2B projektov – logistické parky, skladové haly a priemyselné objekty.",
};

export default function ReferenciePage() {
  return (
    <main className="px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-4 text-3xl font-bold text-brand-primary md:text-4xl">
          Naše realizované B2B projekty
        </h1>
        <p className="mb-12 text-lg text-muted-foreground">
          Prehľad úspešne dokončených maliarskych a natieračskych projektov pre
          developerov, správcov budov a logistické operátorov.
        </p>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <Card key={project.id} className="overflow-hidden">
              <div className="relative h-48 w-full overflow-hidden bg-muted">
                {project.imagePath ? (
                  <Image
                    src={project.imagePath}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    unoptimized
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <ImageIcon className="h-16 w-16 text-muted-foreground/50" />
                  </div>
                )}
              </div>
              <CardHeader>
                <div className="mb-2 flex flex-wrap gap-2">
                  <Badge variant="secondary">{project.client}</Badge>
                  <Badge variant="outline">{project.year}</Badge>
                </div>
                <CardTitle className="text-xl">{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link href={`/referencie/${project.slug}`}>
                    Zobraziť detail projektu
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
