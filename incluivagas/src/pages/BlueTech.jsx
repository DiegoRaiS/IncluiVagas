import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import HeaderLogado from "../components/HeaderLogado";
import "./BlueTech.css";

import blueTechLogo from "../assets/BlueTech.png";

export default function BlueTech() {
  const navigate = useNavigate();

  const [pesquisa, setPesquisa] = useState("");
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false);

  const fotosEmpresa = [
    "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=900&auto=format&fit=crop"
  ];

  const handleEnviarCurriculo = () => {
    navigate("/enviar-curriculo/bluetech");
  };

  return (
    <div className="pagina-bluetech">
      <div className="tela-bluetech">

        <HeaderLogado
          pesquisa={pesquisa}
          setPesquisa={setPesquisa}
          mostrarSugestoes={mostrarSugestoes}
          setMostrarSugestoes={setMostrarSugestoes}
          sugestoes={[]}
          irParaEmpresa={(nome) => navigate(`/empresa/${nome}`)}
        />

        <div className="titulo-bluetech-faixa">
          Perfil Corporativo — BlueTech
        </div>

        <main className="conteudo-bluetech">
          <div className="container-perfil">

            <div className="cartao-topo">
              <div className="marcador-bluetech">
                <img src={blueTechLogo} alt="Logo BlueTech" />
              </div>

              <div className="info-titulos">
                <h1>BlueTech</h1>
                <p className="subtitulo-setor">
                  Inovação em hardware e infraestrutura digital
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
                <h2>Sobre a BlueTech</h2>

                <p>
                  A BlueTech é referência no desenvolvimento de soluções
                  tecnológicas integradas, unindo hardware de ponta e software
                  robusto.
                </p>

                <p>
                  Nosso foco é fornecer infraestrutura digital para empresas
                  que buscam automação, conectividade e eficiência operacional.
                </p>

                <p>
                  Com uma equipe de engenharia altamente especializada,
                  trabalhamos na criação de circuitos, IoT e sistemas
                  embarcados que definem o futuro da indústria tecnológica.
                </p>

                <h2>Nossa Especialidade</h2>

                <p>
                  <strong>Desenvolvimento de Hardware:</strong> Projetamos
                  placas, sensores e dispositivos inteligentes com rigoroso
                  controle de qualidade.
                </p>

                <p>
                  <strong>Infraestrutura Cloud:</strong> Implementamos
                  arquiteturas escaláveis que suportam grandes volumes de
                  dados.
                </p>

                <p>
                  <strong>Automação Industrial:</strong> Criamos sistemas de
                  controle que otimizam processos produtivos complexos.
                </p>
              </div>

              <div className="bloco-lateral">
                <h3>Informações Gerais</h3>

                <ul>
                  <li><strong>Fundação:</strong> 2018</li>
                  <li><strong>Sede:</strong> Fortaleza - CE</li>
                  <li><strong>Funcionários:</strong> 200+</li>
                  <li><strong>Área:</strong> Tecnologia / Engenharia</li>
                  <li><strong>Especialidade:</strong> Hardware e IoT</li>
                  <li><strong>Modelo:</strong> Presencial / Híbrido</li>
                </ul>
              </div>

            </div>

            <div className="secao-galeria-interna">
              <h2>Laboratório e Projetos</h2>

              <div className="galeria-grade">
                {fotosEmpresa.map((foto, index) => (
                  <div className="foto-item" key={index}>
                    <img
                      src={foto}
                      alt={`BlueTech ${index + 1}`}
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