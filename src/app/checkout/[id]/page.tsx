import { TelaCheckout } from "@/components/demo/tela-checkout";

type Props = { params: Promise<{ id: string }> };

export default async function PaginaCheckout({ params }: Props) {
  const { id } = await params;
  return <TelaCheckout experienciaId={id} />;
}
