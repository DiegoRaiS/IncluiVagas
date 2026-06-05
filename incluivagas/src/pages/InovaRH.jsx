import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import HeaderLogado from "../components/HeaderLogado";
import "./InovaRH.css";

import inovarhLogo from "../assets/inovarh-logo.png";

export default function InovaRH() {
  const navigate = useNavigate();

  const [pesquisa, setPesquisa] = useState("");
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false);

  const fotosEmpresa = [
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=900&auto=format&fit=crop"
  ];

  const handleEnviarCurriculo = () => {
    navigate("/enviar-curriculo/InovaRH");
  };

  return (
    <div className="pagina-inovarh">
      <div className="tela-inovarh">

        <HeaderLogado
          pesquisa={pesquisa}
          setPesquisa={setPesquisa}
          mostrarSugestoes={mostrarSugestoes}
          setMostrarSugestoes={setMostrarSugestoes}
          sugestoes={[]}
          irParaEmpresa={(nome) => navigate(`/empresa/${nome}`)}
        />

        <div className="titulo-inovarh-faixa">
          Perfil Corporativo — InovaRH
        </div>

        <main className="conteudo-inovarh">
          <div className="container-perfil">

            <div className="cartao-topo">
              <div className="marcador-inovarh">
                <img src={inovarhLogo} alt="Logo InovaRH" />
              </div>

              <div className="info-titulos">
                <h1>InovaRH</h1>
                <p className="subtitulo-setor">
                  Conectando talentos às melhores oportunidades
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
                  A InovaRH é uma empresa especializada em gestão de pessoas,
                  recrutamento e desenvolvimento profissional. Nosso objetivo é
                  aproximar talentos e empresas, criando conexões que impulsionam
                  carreiras e fortalecem equipes de alta performance.
                </p>

                <p>
                  Atuamos em processos seletivos, treinamento corporativo,
                  desenvolvimento de lideranças e consultoria em recursos humanos,
                  auxiliando organizações a identificar e reter os melhores
                  profissionais.
                </p>

                <p>
                  Nossa equipe é formada por especialistas em RH, psicólogos
                  organizacionais e consultores de carreira que trabalham para
                  construir ambientes corporativos mais produtivos e inclusivos.
                </p>

                <p>
                  Na InovaRH acreditamos que pessoas são o maior patrimônio de uma
                  empresa. Por isso, buscamos soluções que promovam crescimento,
                  engajamento e valorização profissional.
                </p>

                <h2>Como fazemos isso?</h2>

                <p>
                  <strong>Recrutamento Inteligente:</strong> Utilizamos
                  metodologias modernas para identificar profissionais alinhados
                  à cultura e aos objetivos das empresas.
                </p>

                <p>
                  <strong>Capacitação Profissional:</strong> Desenvolvemos
                  treinamentos e programas voltados ao crescimento contínuo dos
                  colaboradores.
                </p>

                <p>
                  <strong>Consultoria em Gestão de Pessoas:</strong> Auxiliamos
                  empresas na criação de estratégias para aumentar produtividade,
                  motivação e retenção de talentos.
                </p>

                <p>
                  <strong>Inclusão e Diversidade:</strong> Promovemos processos
                  seletivos acessíveis e ambientes de trabalho que valorizam a
                  igualdade de oportunidades.
                </p>
              </div>

              <div className="bloco-lateral">
                <h3>Informações Gerais</h3>

                <ul>
                  <li><strong>Fundação:</strong> 2018</li>
                  <li><strong>Sede:</strong> Fortaleza - CE</li>
                  <li><strong>Funcionários:</strong> 90+</li>
                  <li><strong>Área:</strong> Recursos Humanos</li>
                  <li><strong>Especialidade:</strong> Recrutamento e Treinamento</li>
                  <li><strong>Modelo:</strong> Presencial e Híbrido</li>
                </ul>
              </div>

            </div>

            <div className="secao-galeria-interna">
              <h2>Ambiente e Equipe</h2>

              <div className="galeria-grade">
                {fotosEmpresa.map((foto, index) => (
                  <div className="foto-item" key={`foto-inovarh-${index}`}>
                    <img
                      src={foto}
                      alt={`Ambiente InovaRH ${index + 1}`}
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