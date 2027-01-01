import { TelaListaEspera } from "@/components/demo/tela-lista-espera";

type Props = { params: Promise<{ id: string }> };

export default async function PaginaListaEspera({ params }: Props) {
  const { id } = await params;
  return <TelaListaEspera experienciaId={id} />;
}
