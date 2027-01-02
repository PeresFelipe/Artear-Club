import type { Experiencia } from "@/domain/tipos";

type Props = {
  cor: Experiencia["cor"];
  experienciaId?: string;
  titulo?: string;
  compacta?: boolean;
};

const imagensPorExperiencia: Record<string, { src: string; alt: string }> = {
  "ceramica-manual": {
    src: "/images/foto-encontro-mesa.jpg",
    alt: "Participantes reunidos em mesa comunitária colorida durante encontro do Artear",
  },
  "pintura-intuitiva": {
    src: "/images/foto-materiais-tintas.jpg",
    alt: "Tubos de tinta acrílica e flores silvestres sobre tecido xadrez azul",
  },
  "flores-e-afeto": {
    src: "/images/foto-hero-tela.jpg",
    alt: "Tela pintada à mão com a frase Artear conexão que vira arte e flores ao lado",
  },
  "aquarela-calma": {
    src: "/images/foto-materiais-pinceis.jpg",
    alt: "Pincéis e potes de tinta organizados sobre toalha xadrez azul ao ar livre",
  },
  "bordado-afetivo": {
    src: "/images/foto-encontro-tacas.jpg",
    alt: "Encontro de pintura artesanal com participantes criando juntos em volta da mesa",
  },
  "pausa-sensorial": {
    src: "/images/foto-materiais-tintas.jpg",
    alt: "Materiais de pintura preparados para uma experiência criativa",
  },
};

export function IlustracaoExperiencia({
  cor,
  experienciaId,
  titulo,
  compacta = false,
}: Props) {
  const imagem = experienciaId ? imagensPorExperiencia[experienciaId] : undefined;

  if (imagem) {
    return (
      <div className={`arte arte--foto arte--${cor}${compacta ? " arte--compacta" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imagem.src}
          alt={titulo ? `${titulo} — ${imagem.alt}` : imagem.alt}
          className="arte__imagem"
          loading={compacta ? "lazy" : "eager"}
        />
        <span className="arte__veio" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className={`arte arte--${cor}${compacta ? " arte--compacta" : ""}`}>
      <div className="arte__xadrez" aria-hidden="true" />
      <svg className="arte__doodle" viewBox="0 0 240 240" fill="none" aria-hidden="true">
        <circle cx="120" cy="120" r="78" fill="rgba(255,252,250,0.42)" />
        <path
          d="M120 42L133 98L190 120L133 142L120 198L107 142L50 120L107 98Z"
          fill="rgba(255,252,250,0.88)"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="66" cy="64" r="10" fill="currentColor" />
        <circle cx="178" cy="176" r="12" fill="currentColor" />
      </svg>
      <span className="arte__assinatura">conexão que vira arte</span>
    </div>
  );
}
