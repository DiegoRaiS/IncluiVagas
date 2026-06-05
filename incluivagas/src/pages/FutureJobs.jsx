import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import HeaderLogado from "../components/HeaderLogado";
import "./FutureJobs.css";

import futureJobsLogo from "../assets/futurejobs-logo.png";

export default function FutureJobs() {
  const navigate = useNavigate();

  const [pesquisa, setPesquisa] = useState("");
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false);

  const fotosEmpresa = [
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=900&auto=format&fit=crop"
  ];

  const handleEnviarCurriculo = () => {
    navigate("/enviar-curriculo/futurejobs");
  };

  return (
    <div className="pagina-futurejobs">
      <div className="tela-futurejobs">

        <HeaderLogado
          pesquisa={pesquisa}
          setPesquisa={setPesquisa}
          mostrarSugestoes={mostrarSugestoes}
          setMostrarSugestoes={setMostrarSugestoes}
          sugestoes={[]}
          irParaEmpresa={(nome) => navigate(`/empresa/${nome}`)}
        />

        <div className="titulo-futurejobs-faixa">
          Perfil Corporativo — FutureJobs
        </div>

        <main className="conteudo-futurejobs">
          <div className="container-perfil">

            <div className="cartao-topo">
              <div className="marcador-futurejobs">
                <img src={futureJobsLogo} alt="Logo FutureJobs" />
              </div>

              <div className="info-titulos">
                <h1>FutureJobs</h1>
                <p className="subtitulo-setor">
                  Conectando talentos ao futuro profissional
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
                  A FutureJobs é uma empresa especializada em recrutamento,
                  seleção e desenvolvimento de carreiras, criada para conectar
                  profissionais qualificados às melhores oportunidades do
                  mercado.
                </p>

                <p>
                  Nossa missão é aproximar talentos e empresas de forma
                  eficiente, moderna e inclusiva, utilizando tecnologia para
                  tornar os processos seletivos mais rápidos e assertivos.
                </p>

                <h2>Como Fazemos Isso?</h2>

                <p>
                  <strong>Recrutamento Inteligente:</strong> Utilizamos
                  ferramentas modernas para encontrar profissionais alinhados às
                  necessidades de cada empresa.
                </p>

                <p>
                  <strong>Desenvolvimento Profissional:</strong> Oferecemos
                  treinamentos, mentorias e orientações para aumentar a
                  empregabilidade dos candidatos.
                </p>

                <p>
                  <strong>Processos Inclusivos:</strong> Promovemos igualdade de
                  oportunidades e incentivamos a diversidade em todas as etapas
                  de seleção.
                </p>
              </div>

              <div className="bloco-lateral">
                <h3>Informações Gerais</h3>

                <ul>
                  <li><strong>Fundação:</strong> 2020</li>
                  <li><strong>Sede:</strong> Fortaleza - CE</li>
                  <li><strong>Funcionários:</strong> 120+</li>
                  <li><strong>Área:</strong> Recursos Humanos</li>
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
                      alt={`Ambiente FutureJobs ${index + 1}`}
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