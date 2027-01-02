import Link from "next/link";
import type { ReactNode } from "react";

type CabecalhoProps = {
  secao: string;
  titulo: ReactNode;
  descricao?: string;
};

export function CabecalhoDemo({ secao, titulo, descricao }: CabecalhoProps) {
  return (
    <>
      <header className="demo-cabecalho">
        <Link className="demo-marca" href="/" aria-label="Artear Club, início">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-artear.png"
            alt="Artear"
            className="demo-marca__logo"
          />
        </Link>
        <nav className="demo-navegacao" aria-label="Navegação da demonstração">
          <Link href="/experiencias">Experiências</Link>
          <Link href="/minha-conta">Minha conta</Link>
          <Link href="/admin">Administração</Link>
          <Link href="/demonstracao">Cenários</Link>
          <Link href="/login">Trocar perfil</Link>
        </nav>
      </header>
      <section className="demo-titulo">
        <span className="demo-etiqueta"><i /> {secao}</span>
        <h1>{titulo}</h1>
        {descricao && <p>{descricao}</p>}
      </section>
    </>
  );
}

export function CartaoDemo({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={"demo-cartao " + className}>{children}</section>;
}

export function BotaoDemo({
  children,
  onClick,
  variante = "principal",
  disabled = false,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  variante?: "principal" | "neutro" | "perigo" | "contorno";
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return <button type={type} className={"demo-botao demo-botao--" + variante} onClick={onClick} disabled={disabled}>{children}</button>;
}

export function AvisoSimulado({ children = "Demonstração: nada será cobrado, reservado ou enviado de verdade." }: { children?: ReactNode }) {
  return <p className="demo-aviso" role="note"><strong>DEMO</strong> {children}</p>;
}

export function MensagemDemo({ texto }: { texto: string }) {
  if (!texto) return null;
  return <p className="demo-mensagem" role="status">{texto}</p>;
}

export function EstadoVazioDemo({ titulo, texto }: { titulo: string; texto: string }) {
  return <div className="demo-vazio"><span aria-hidden="true">✳</span><h2>{titulo}</h2><p>{texto}</p></div>;
}
