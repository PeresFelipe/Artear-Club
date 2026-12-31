import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetalheExperiencia } from "@/components/detalhe-experiencia";
import { experiencias } from "@/data/experiencias";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return experiencias.map((experiencia) => ({ id: experiencia.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const experiencia = experiencias.find((item) => item.id === id);

  return {
    title: experiencia
      ? `${experiencia.titulo} | Artear Club`
      : "Experiência não encontrada | Artear Club",
  };
}

export default async function PaginaDetalhe({ params }: PageProps) {
  const { id } = await params;
  const experiencia = experiencias.find((item) => item.id === id);

  if (!experiencia) notFound();

  return <DetalheExperiencia experiencia={experiencia} />;
}
