export type CategoriaExperiencia =
  | "Todas"
  | "Arte"
  | "Cerâmica"
  | "Pintura"
  | "Bem-estar";

export type Experiencia = {
  id: string;
  titulo: string;
  categoria: Exclude<CategoriaExperiencia, "Todas">;
  descricao: string;
  data: string;
  horario: string;
  duracao: string;
  formato?: string;
  preco: number;
  vagas: number;
  destaque: string;
  cor: "terracota" | "lavanda" | "oliva" | "azul";
  estado: "disponivel" | "esgotado";
  local: string;
  materiais: string[];
  inclui: string[];
  nivel: string;
};
