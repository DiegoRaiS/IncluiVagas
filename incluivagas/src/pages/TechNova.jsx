import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import HeaderLogado from "../components/HeaderLogado";
import "./TechNova.css";

// Altere a linha da logo para puxar o arquivo .png
import technovaLogo from "../assets/technova-logo.png";
import inclusao2 from "../assets/inclusao2.jpg";

export default function TechNova() {
  const navigate = useNavigate();
  
  // Estados para o cabeçalho funcionar corretamente caso usem a busca dentro dessa página
  const [pesquisa, setPesquisa] = useState("");
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false);

  // Fotos específicas da TechNova sincronizadas com a Tela Inicial
  const fotosEmpresa = [
    inclusao2,
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=900&auto=format&fit=crop"
  ];

  const handleEnviarCurriculo = () => {
    navigate("/enviar-curriculo/technova");
  };

  return (
    <div className="pagina-technova">
      <div className="tela-technova">
        
        {/* Cabeçalho Unificado */}
        <HeaderLogado 
          pesquisa={pesquisa}
          setPesquisa={setPesquisa}
          mostrarSugestoes={mostrarSugestoes}
          setMostrarSugestoes={setMostrarSugestoes}
          sugestoes={[]}
          irParaEmpresa={(nome) => navigate(`/empresa/${nome}`)}
        />

        {/* Faixa de Título Superior */}
        <div className="titulo-technova-faixa">
          Perfil Corporativo — TechNova
        </div>

        {/* Conteúdo Principal */}
        <main className="conteudo-technova">
          <div className="container-perfil">
            
            {/* Bloco de Cabeçalho da Empresa */}
            <div className="cartao-topo">
              <div className="marcador-technova">
                {technovaLogo ? (
                  <img src={technovaLogo} alt="Logo TechNova" />
                ) : (
                  "✥"
                )}
              </div>
              <div className="info-titulos">
                <h1>TechNova</h1>
                <p className="subtitulo-setor">Tecnologia, Inovação e Transformação Digital</p>
              </div>
              <button className="botao-enviar-cv" onClick={handleEnviarCurriculo}>
                Enviar Currículo
              </button>
            </div>

            {/* Descrição e Detalhes */}
            <div className="secao-detalhes">
              <div className="bloco-texto">
                <h2>Sobre a Empresa</h2>
                <p>
                  A TechNova é uma empresa especializada em tecnologia e inovação,
                  dedicada ao desenvolvimento de soluções digitais inteligentes para
                  empresas de diversos setores do mercado.
                </p>
                <p>
                  Atuamos nas áreas de desenvolvimento de software, computação em nuvem,
                  inteligência artificial e automação de processos, ajudando organizações 
                  a alcançarem maior produtividade e eficiência com arquiteturas modernas.
                </p>
              </div>

              <div className="bloco-lateral">
                <h3>Informações Gerais</h3>
                <ul>
                  <li><strong>Localização:</strong> Fortaleza - CE</li>
                  <li><strong>Tamanho:</strong> 100 - 500 colaboradores</li>
                  <li><strong>Atuação:</strong> Híbrido / Remoto</li>
                </ul>
              </div>
            </div>

            {/* Galeria de Fotos Interna */}
            <div className="secao-galeria-interna">
              <h2>Conheça nosso Ambiente</h2>
              <div className="galeria-grade">
                {fotosEmpresa.map((foto, index) => (
                  <div className="foto-item" key={typeof foto === 'string' ? foto : `foto-technova-${index}`}>
                    <img src={foto} alt={`Instalações da TechNova ${index + 1}`} />
                  </div>
                ))}
              </div>
            </div>

            {/* Botão de voltar */}
            <div className="container-voltar">
              <button className="botao-voltar" onClick={() => navigate("/inicio")}>
                ← Voltar para Vagas
              </button>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}