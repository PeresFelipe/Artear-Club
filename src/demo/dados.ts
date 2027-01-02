import { experiencias } from "@/data/experiencias";
import type { EstadoDemo, EventoAdminDemo } from "@/domain/demonstracao";

export const inicioDasSessoes: Record<string, number> = {
  "ceramica-manual": Date.parse("2027-01-16T14:00:00-03:00"),
  "pintura-intuitiva": Date.parse("2027-01-23T15:00:00-03:00"),
  "flores-e-afeto": Date.parse("2027-01-31T10:00:00-03:00"),
  "aquarela-calma": Date.parse("2027-02-07T09:30:00-03:00"),
  "bordado-afetivo": Date.parse("2027-02-14T14:00:00-03:00"),
  "pausa-sensorial": Date.parse("2027-02-21T10:00:00-03:00"),
};

function criarEventosIniciais(): EventoAdminDemo[] {
  return experiencias.map((experiencia) => ({
    id: "evento-" + experiencia.id,
    experienciaId: experiencia.id,
    titulo: experiencia.titulo,
    descricao: experiencia.descricao,
    dataEvento: inicioDasSessoes[experiencia.id] ? new Date(inicioDasSessoes[experiencia.id]).toISOString().slice(0, 10) : "2027-02-01",
    horario: experiencia.horario,
    local: experiencia.local,
    precoReais: experiencia.preco,
    capacidade: experiencia.vagas,
    publicado: true,
    vendasSimuladas: false,
    categoria: experiencia.categoria,
    duracao: experiencia.duracao,
    formato: experiencia.formato ?? "Oficina presencial demonstrativa",
    cor: experiencia.cor,
    destaque: experiencia.destaque,
    materiais: [...experiencia.materiais],
    inclui: [...experiencia.inclui],
    nivel: experiencia.nivel,
    blocos: [
      { id: "bloco-texto", tipo: "texto", titulo: "Sobre a experiência", conteudo: experiencia.descricao },
      { id: "bloco-imagem", tipo: "imagem", titulo: "Imagem de capa", conteudo: "Arte demonstrativa original" },
      { id: "bloco-detalhes", tipo: "detalhes", titulo: "O que está incluso", conteudo: experiencia.inclui.join(", ") },
      { id: "bloco-parceiro", tipo: "parceiro", titulo: "Espaço parceiro", conteudo: "Parceiro fictício da demonstração" },
      { id: "bloco-acao", tipo: "acao", titulo: "Chamada", conteudo: "Descobrir esta experiência" },
    ],
  }));
}

export function criarEstadoInicial(): EstadoDemo {
  return {
    papel: null,
    reservas: [],
    ingressos: [],
    filaEspera: [
      { id: "espera-demo-01", experienciaId: "flores-e-afeto", entrouEm: 1, estado: "ativa", clienteId: "cliente-demo-semente-01" },
      { id: "espera-demo-02", experienciaId: "flores-e-afeto", entrouEm: 2, estado: "ativa", clienteId: "cliente-demo-semente-02" },
    ],
    ofertas: [],
    eventos: criarEventosIniciais(),
    capacidades: Object.fromEntries(experiencias.map((experiencia) => [experiencia.id, experiencia.vagas])),
    auditoriaCorrecoes: [],
    proximoNumero: 1,
  };
}
