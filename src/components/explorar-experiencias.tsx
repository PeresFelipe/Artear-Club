"use client";

import { useState } from "react";
import Link from "next/link";
import { useDemonstracao } from "@/demo/contexto";
import { IlustracaoExperiencia } from "@/components/ilustracao-experiencia";
import { formatarMoeda } from "@/domain/formatacao";
import type { CategoriaExperiencia } from "@/domain/tipos";

const categorias: CategoriaExperiencia[] = [
  "Todas",
  "Arte",
  "Cerâmica",
  "Pintura",
  "Bem-estar",
];

export function ExplorarExperiencias() {
  const experiencias = useDemonstracao().listarExperienciasPublicadas();
  const [categoria, setCategoria] = useState<CategoriaExperiencia>("Todas");
  const [somenteDisponiveis, setSomenteDisponiveis] = useState(false);

  const lista = experiencias.filter((experiencia) => {
    const combinaCategoria = categoria === "Todas" || experiencia.categoria === categoria;
    const combinaDisponibilidade = !somenteDisponiveis || experiencia.estado === "disponivel";
    return combinaCategoria && combinaDisponibilidade;
  });

  return (
    <main className="explorar">
      <header className="explorar__cabecalho">
        <Link className="link-voltar" href="/">← Voltar ao início</Link>
        <div className="sobretitulo"><span /> AGENDA DE EXPERIÊNCIAS</div>
        <h1>Encontre algo<br /><em>que desperte você.</em></h1>
        <p>Pequenos encontros, novas descobertas e tempo de qualidade para criar.</p>
      </header>

      <section className="explorar__conteudo" aria-labelledby="titulo-lista">
        <div className="explorar__barra">
          <div className="filtros" aria-label="Filtrar por categoria">
            {categorias.map((item) => (
              <button
                key={item}
                className={categoria === item ? "filtro filtro--ativo" : "filtro"}
                type="button"
                aria-pressed={categoria === item}
                onClick={() => setCategoria(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="filtro-disponibilidade">
            <input
              type="checkbox"
              checked={somenteDisponiveis}
              onChange={(evento) => setSomenteDisponiveis(evento.target.checked)}
            />
            Mostrar apenas com vagas
          </label>
        </div>

        <div className="explorar__resultado">
          <h2 id="titulo-lista">Experiências para viver</h2>
          <span>{lista.length} encontradas</span>
        </div>

        {lista.length > 0 ? (
          <div className="grade-experiencias grade-experiencias--explorar">
            {lista.map((experiencia, indice) => (
              <article className="cartao-experiencia" key={experiencia.id}>
                <Link
                  className="cartao-experiencia__visual"
                  href={`/experiencias/${experiencia.id}`}
                >
                  <IlustracaoExperiencia
                    cor={experiencia.cor}
                    experienciaId={experiencia.id}
                    titulo={experiencia.titulo}
                  />
                  <span className="cartao-experiencia__numero">{String(indice + 1).padStart(2, "0")}</span>
                  <span className="cartao-experiencia__selo">{experiencia.destaque}</span>
                </Link>
                <div className="cartao-experiencia__corpo">
                  <div className="cartao-experiencia__meta">
                    <span>{experiencia.categoria}</span>
                    <span>{experiencia.data}</span>
                  </div>
                  <h3><Link href={`/experiencias/${experiencia.id}`}>{experiencia.titulo}</Link></h3>
                  <p>{experiencia.descricao}</p>
                  <div className="cartao-experiencia__rodape">
                    <div><strong>{formatarMoeda(experiencia.preco)}</strong><span> / pessoa</span></div>
                    <Link className="botao-circular" href={`/experiencias/${experiencia.id}`} aria-label={`↗ Abrir ${experiencia.titulo}`}>↗</Link>
                  </div>
                  <span className={experiencia.estado === "disponivel" ? "estado-vaga" : "estado-esgotado"}>
                    {experiencia.estado === "disponivel" ? `${experiencia.vagas} vagas demonstrativas` : "Esgotado · lista de espera demonstrativa"}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="estado-vazio">
            <span aria-hidden="true">✳</span>
            <h3>Nenhuma experiência encontrada.</h3>
            <p>Experimente outra categoria ou remova o filtro de disponibilidade.</p>
            <button
              className="link-sutil"
              type="button"
              onClick={() => {
                setCategoria("Todas");
                setSomenteDisponiveis(false);
              }}
            >
              Limpar filtros ↗
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
