import { TelaPagamento } from "@/components/demo/tela-pagamento";

type Props = { params: Promise<{ reservaId: string }> };

export default async function PaginaPagamento({ params }: Props) {
  const { reservaId } = await params;
  return <TelaPagamento reservaId={reservaId} />;
}
