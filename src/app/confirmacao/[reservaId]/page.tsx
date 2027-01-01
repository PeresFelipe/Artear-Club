import { TelaConfirmacao } from "@/components/demo/tela-confirmacao";

type Props = { params: Promise<{ reservaId: string }> };

export default async function PaginaConfirmacao({ params }: Props) {
  const { reservaId } = await params;
  return <TelaConfirmacao reservaId={reservaId} />;
}
