import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import HeaderLogado from "../components/HeaderLogado";
import "./Coppardi.css";

// Importações dos seus assets (ajuste os caminhos se necessário)
import coppardiLogo from "../assets/copardi.png";
import inclusao1 from "../assets/inclusao1.jpg";

export default function Coppardi() {
  const navigate = useNavigate();
  
  // Estados para o cabeçalho funcionar corretamente caso usem a busca dentro dessa página
  const [pesquisa, setPesquisa] = useState("");
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false);

  // Fotos específicas da Coppardi para preencher a página interna
  const fotosEmpresa = [
    inclusao1,
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=900&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=900&auto=format&fit=crop"
  ];

  const handleEnviarCurriculo = () => {
    // AJUSTADO: Agora envia o ID 'coppardi' para a rota dinâmica do App.jsx
    navigate("/enviar-curriculo/coppardi");
  };

  return (
    <div className="pagina-coppardi">
      <div className="tela-coppardi">
        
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
        <div className="titulo-coppardi-faixa">
          Perfil Corporativo — Coppardi
        </div>

        {/* Conteúdo Principal */}
        <main className="conteudo-coppardi">
          <div className="container-perfil">
            
            {/* Bloco de Cabeçalho da Empresa */}
            <div className="cartao-topo">
              <div className="marcador-coppardi">
                {coppardiLogo ? (
                  <img src={coppardiLogo} alt="Logo Coppardi" />
                ) : (
                  "✥"
                )}
              </div>
              <div className="info-titulos">
                <h1>Coppardi</h1>
                <p className="subtitulo-setor">Tecnologia, Inovação & Soluções Digitais</p>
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
                  A Coppardi é uma empresa líder no setor de desenvolvimento tecnológico, 
                  focada em criar soluções acessíveis, inteligentes e de alto impacto para o mercado global. 
                  Nosso ambiente valoriza a diversidade, o aprendizado contínuo e a colaboração em equipe.
                </p>
                <p>
                  Buscamos talentos que queiram transformar o futuro através de linhas de código, 
                  design focado na experiência do usuário e arquiteturas de sistemas robustas.
                </p>
              </div>

              <div className="bloco-lateral">
                <h3>Informações Gerais</h3>
                <ul>
                  <li><strong>Localização:</strong> Fortaleza - CE</li>
                  <li><strong>Tamanho:</strong> 100 - 500 colaboradores</li>
                  <li><strong>Atuação:</strong> Remoto / Híbrido</li>
                </ul>
              </div>
            </div>

            {/* Galeria de Fotos Interna */}
            <div className="secao-galeria-interna">
              <h2>Conheça nosso Ambiente</h2>
              <div className="galeria-grade">
                {fotosEmpresa.map((foto, index) => (
                  <div className="foto-item" key={typeof foto === 'string' ? foto : `foto-coppardi-${index}`}>
                    <img src={foto} alt={`Instalações da Coppardi ${index + 1}`} />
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