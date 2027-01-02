import { DetalheExperiencia } from "@/components/detalhe-experiencia";

type PageProps = { params: Promise<{ id: string }> };

export default async function PaginaDetalhe({ params }: PageProps) {
  const { id } = await params;
  return <DetalheExperiencia experienciaId={id} />;
}
