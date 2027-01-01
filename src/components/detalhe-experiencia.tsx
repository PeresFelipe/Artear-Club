import Link from "next/link";
import type { Experiencia } from "@/domain/tipos";
import { formatarMoeda } from "@/domain/formatacao";
import { IlustracaoExperiencia } from "@/components/ilustracao-experiencia";

type Props = {
  experiencia: Experiencia;
};

export function DetalheExperiencia({ experiencia }: Props) {
  return (
    <main className="detalhe-experiencia">
      <div className="detalhe-experiencia__topo">
        <Link className="link-voltar" href="/experiencias">← Voltar para experiências</Link>
        <span className="detalhe-experiencia__codigo">EXPERIÊNCIA / {experiencia.id.toUpperCase()}</span>
      </div>

      <div className="detalhe-experiencia__grade">
        <div className="detalhe-experiencia__visual">
          <IlustracaoExperiencia cor={experiencia.cor} />
          <span className="detalhe-experiencia__selo">{experiencia.destaque}</span>
        </div>

        <article className="detalhe-experiencia__conteudo">
          <div className="sobretitulo"><span /> {experiencia.categoria.toUpperCase()} · {experiencia.data}</div>
          <h1>{experiencia.titulo}</h1>
          <p className="detalhe-experiencia__descricao">{experiencia.descricao}</p>

          <div className="detalhe-experiencia__dados">
            <div><span>QUANDO</span><strong>{experiencia.data}</strong><small>{experiencia.horario}</small></div>
            <div><span>DURAÇÃO</span><strong>{experiencia.duracao}</strong><small>Tempo para experimentar</small></div>
            <div><span>ONDE</span><strong>{experiencia.local}</strong><small>Local ilustrativo da demonstração</small></div>
          </div>

          <div className="detalhe-experiencia__preco">
            <div><strong>{formatarMoeda(experiencia.preco)}</strong><span>por pessoa · valor fictício</span></div>
            <span className={experiencia.estado === "disponivel" ? "estado-vaga" : "estado-esgotado"}>
              {experiencia.estado === "disponivel" ? `${experiencia.vagas} vagas demonstrativas` : "Esgotado no cenário"}
            </span>
          </div>

          <div className="detalhe-experiencia__nota">
            <span aria-hidden="true">✳</span>
            <p><strong>{experiencia.nivel}</strong><br />Você não precisa trazer experiência anterior. A proposta é experimentar no seu ritmo.</p>
          </div>
          {experiencia.estado === "disponivel" ? (
            <Link className="botao botao--terracota" href={`/checkout/${experiencia.id}`}>
              Continuar para reserva demonstrativa <span aria-hidden="true">↗</span>
            </Link>
          ) : (
            <Link className="botao botao--terracota" href={`/lista-de-espera/${experiencia.id}`}>
              Entrar na lista de espera demo <span aria-hidden="true">↗</span>
            </Link>
          )}
          <Link className="demo-link detalhe-experiencia__voltar" href="/experiencias">Explorar outras experiências ↗</Link>
          <small className="detalhe-experiencia__aviso">Demonstração: nenhuma reserva ou cobrança será realizada.</small>
        </article>
      </div>

      <section className="detalhe-experiencia__secao">
        <div>
          <div className="sobretitulo"><span /> O QUE VAMOS USAR</div>
          <h2>Materiais para<br /><em>colocar a ideia no mundo.</em></h2>
          <ul>{experiencia.materiais.map((material) => <li key={material}>{material}</li>)}</ul>
        </div>
        <div>
          <div className="sobretitulo"><span /> O QUE ESTÁ INCLUÍDO</div>
          <h2>Você só precisa<br /><em>chegar e aproveitar.</em></h2>
          <ul>{experiencia.inclui.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
    </main>
  );
}
