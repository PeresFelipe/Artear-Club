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

const pessoas = [
  {
    nome: "Bella",
    descricao: "Administração, crochê e pintura",
    imagem: "/images/dona-bella.jpg",
    cor: "lilas",
  },
  {
    nome: "Kamila",
    descricao: "Criatividade, cozinha e comunidade",
    imagem: "/images/dona-kamila.jpg",
    cor: "pink",
  },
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
            {lista.map((experiencia) => (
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

      <section className="experiencias-nosso-jeito" id="nosso-jeito" aria-labelledby="titulo-nosso-jeito">
        <header className="secao-cabecalho">
          <div>
            <div className="sobretitulo"><span /> NOSSO JEITO</div>
            <h2 id="titulo-nosso-jeito">Criar junto,<br /><em>sem complicar.</em></h2>
          </div>
          <p>Encontros leves, guiados por gente que gosta de criar e receber. Você não precisa chegar sabendo: a gente prepara o espaço e os materiais.</p>
        </header>

        <div className="experiencias-nosso-jeito__conteudo">
          <div className="experiencias-nosso-jeito__pessoas" aria-label="Quem faz o Artear">
            {pessoas.map((pessoa) => (
              <article className={`cartao-dona cartao-dona--${pessoa.cor}`} key={pessoa.nome}>
                <div className="cartao-dona__imagem">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={pessoa.imagem} alt={`Retrato ilustrado de ${pessoa.nome}`} loading="lazy" />
                </div>
                <div className="cartao-dona__rodape"><h3>{pessoa.nome}</h3><p>{pessoa.descricao}</p></div>
              </article>
            ))}
          </div>
          <ol className="experiencias-nosso-jeito__passos" aria-label="Como funciona uma experiência">
            <li><span>01</span><div><h3>Escolha seu encontro</h3><p>Veja a agenda, a proposta, a data e o valor de cada experiência.</p></div></li>
            <li><span>02</span><div><h3>Venha como você é</h3><p>Os materiais e a orientação estão preparados para você experimentar no seu ritmo.</p></div></li>
            <li><span>03</span><div><h3>Faça algo seu</h3><p>Crie, compartilhe o momento e leve consigo o que fez.</p></div></li>
          </ol>
        </div>
      </section>
    </main>
  );
}
