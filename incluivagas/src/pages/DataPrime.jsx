import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import HeaderLogado from "../components/HeaderLogado";
import "./DataPrime.css";

import dataPrimeLogo from "../assets/DataPrime.png";

export default function DataPrime() {
  const navigate = useNavigate();

  const [pesquisa, setPesquisa] = useState("");
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false);

  const fotosEmpresa = [
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1556155092-490a1ba16284?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=900&auto=format&fit=crop"
  ];

  const handleEnviarCurriculo = () => {
    navigate("/enviar-curriculo/dataprime");
  };

  return (
    <div className="pagina-dataprime">
      <div className="tela-dataprime">

        <HeaderLogado
          pesquisa={pesquisa}
          setPesquisa={setPesquisa}
          mostrarSugestoes={mostrarSugestoes}
          setMostrarSugestoes={setMostrarSugestoes}
          sugestoes={[]}
          irParaEmpresa={(nome) => navigate(`/empresa/${nome}`)}
        />

        <div className="titulo-dataprime-faixa">
          Perfil Corporativo — DataPrime
        </div>

        <main className="conteudo-dataprime">
          <div className="container-perfil">

            <div className="cartao-topo">
              <div className="marcador-dataprime">
                <img src={dataPrimeLogo} alt="Logo DataPrime" />
              </div>

              <div className="info-titulos">
                <h1>DataPrime</h1>
                <p className="subtitulo-setor">
                  Transformando dados em decisões inteligentes
                </p>
              </div>

              <button
                className="botao-enviar-cv"
                onClick={handleEnviarCurriculo}
              >
                Enviar Currículo
              </button>
            </div>

            <div className="secao-detalhes">

              <div className="bloco-texto">
                <h2>Quem Somos</h2>

                <p>
                  A DataPrime é uma empresa especializada em análise de dados,
                  Business Intelligence e Inteligência Artificial.
                </p>

                <p>
                  Nosso objetivo é transformar grandes volumes de dados em
                  informações estratégicas que auxiliem empresas a tomar
                  decisões mais rápidas e eficientes.
                </p>

                <p>
                  Atuamos em diversos segmentos, oferecendo soluções de análise,
                  visualização de dados, modelagem preditiva e automação de
                  processos analíticos para organizações que desejam aumentar
                  sua competitividade.
                </p>

                <p>
                  Nossa equipe é composta por cientistas de dados, analistas,
                  engenheiros de dados e especialistas em tecnologia
                  comprometidos em gerar valor por meio da informação.
                </p>

                <p>
                  Na DataPrime acreditamos que dados são um dos ativos mais
                  valiosos das empresas modernas. Por isso, desenvolvemos
                  soluções seguras, escaláveis e orientadas a resultados.
                </p>

                <h2>Como Fazemos Isso?</h2>

                <p>
                  <strong>Análise de Dados:</strong> Identificamos padrões,
                  tendências e oportunidades que auxiliam na tomada de decisões
                  estratégicas.
                </p>

                <p>
                  <strong>Business Intelligence:</strong> Criamos dashboards e
                  relatórios interativos que facilitam a visualização dos
                  indicadores mais importantes do negócio.
                </p>

                <p>
                  <strong>Inteligência Artificial:</strong> Desenvolvemos
                  modelos inteligentes para previsão de cenários, automação de
                  processos e apoio à tomada de decisões.
                </p>

                <p>
                  <strong>Engenharia de Dados:</strong> Construímos estruturas
                  robustas para armazenamento, integração e processamento de
                  grandes volumes de informações.
                </p>
              </div>

              <div className="bloco-lateral">
                <h3>Informações Gerais</h3>

                <ul>
                  <li><strong>Fundação:</strong> 2020</li>
                  <li><strong>Sede:</strong> São Paulo - SP</li>
                  <li><strong>Funcionários:</strong> 110+</li>
                  <li><strong>Área:</strong> Ciência de Dados</li>
                  <li><strong>Especialidade:</strong> BI e Inteligência Artificial</li>
                  <li><strong>Modelo:</strong> Híbrido</li>
                </ul>
              </div>

            </div>

            <div className="secao-galeria-interna">
              <h2>Ambiente e Equipe</h2>

              <div className="galeria-grade">
                {fotosEmpresa.map((foto, index) => (
                  <div className="foto-item" key={index}>
                    <img
                      src={foto}
                      alt={`DataPrime ${index + 1}`}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="container-voltar">
              <button
                className="botao-voltar"
                onClick={() => navigate("/inicio")}
              >
                ← Voltar para Vagas
              </button>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}