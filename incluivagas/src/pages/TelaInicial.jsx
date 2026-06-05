import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom"; 
import "./TelaInicial.css";

// IMPORTAÇÃO DO COMPONENTE GLOBAL DE CABEÇALHO UNIFICADO
import HeaderLogado from "../components/HeaderLogado"; 

import coppardiLogo from "../assets/copardi.png";
import blueTechLogo from "../assets/BlueTech.png";
import techNovaLogo from "../assets/technova-logo.png";
import inovaRHLogo from "../assets/inovarh-logo.png";
import dataPrimeLogo from "../assets/DataPrime.png";
import futureJobsLogo from "../assets/futurejobs-logo.png";
import inclusao1 from "../assets/inclusao1.jpg";
import inclusao2 from "../assets/inclusao2.jpg";
import inclusao3 from "../assets/inclusao3.jpg";

const empresas = [
  {
    nome: "Coppardi",
    logo: coppardiLogo,
    fotos: [
      inclusao1,
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=900&auto=format&fit=crop",
    ],
  },
  {
    nome: "TechNova",
    logo: techNovaLogo,
    fotos: [
      inclusao2,
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=900&auto=format&fit=crop",
    ],
  },
  {
    nome: "InovaRH",
    logo: inovaRHLogo,
    fotos: [
      inclusao3,
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=900&auto=format&fit=crop",
    ],
  },
  {
    nome: "BlueTech",
    logo: blueTechLogo,
    fotos: [
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=900&auto=format&fit=crop",
    ],
  },
  {
    nome: "DataPrime",
    logo: dataPrimeLogo,
    fotos: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556155092-490a1ba16284?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=900&auto=format&fit=crop",
    ],
  },
  {
    nome: "FutureJobs",
    logo: futureJobsLogo,
    fotos: [
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=900&auto=format&fit=crop",
    ],
  },
];

export default function TelaInicial() {
  const navigate = useNavigate(); 
  const [pesquisa, setPesquisa] = useState("");
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false);
  const empresaRefs = useRef({});

  const sugestoes = empresas.filter((empresa) =>
    empresa.nome.toLowerCase().includes(pesquisa.toLowerCase())
  );

  function irParaEmpresa(nomeEmpresa) {
    const elemento = empresaRefs.current[nomeEmpresa];

    console.log("Nome pesquisado:", nomeEmpresa);
    console.log("Elemento encontrado pelo Ref:", elemento); //dssdsd


    if (elemento) {
      elemento.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setPesquisa(nomeEmpresa);
    setMostrarSugestoes(false);
  }

  function pesquisarComEnter(event) {
    event.preventDefault();

    if (sugestoes.length > 0) {
      irParaEmpresa(sugestoes[0].nome);
    }
  }

  return (
    <div className="pagina">
      <div className="tela">
        
        <HeaderLogado 
          ehTelaInicial={true}
          pesquisa={pesquisa}
          setPesquisa={setPesquisa}
          mostrarSugestoes={mostrarSugestoes}
          setMostrarSugestoes={setMostrarSugestoes}
          sugestoes={sugestoes}
          irParaEmpresa={irParaEmpresa}
          pesquisarComEnter={pesquisarComEnter}
        />

        <div className="titulo">
          Mande seu currículo para empresas de seu interesse
        </div>

        <section className="conteudo">
          <div className="lista-empresas">
            {empresas.map((empresa) => (
              <div
                className="empresa"
                key={empresa.nome}
                ref={(elemento) => {
                  empresaRefs.current[empresa.nome] = elemento;
                }}
              >
                <div className="linha-empresa"></div>

                <div className="empresa-cabecalho">
                  <div className="marcador">
                    {empresa.logo ? (
                      <img src={empresa.logo} alt={`Logo da empresa ${empresa.nome}`} />
                    ) : (
                      "✥"
                    )}
                  </div>

                  <h2>
                    {empresa.nome} -{" "}
                    <span 
                      style={{ textDecoration: 'underline', cursor: 'pointer', color: 'white' }} 
                      onClick={() => navigate(`/empresa/${empresa.nome}`)}
                    >
                      Veja Mais
                    </span>
                  </h2>
                </div>

                <div className="galeria">
                  {empresa.fotos.map((foto, index) => (
                    <img 
                      src={foto} 
                      alt={`Imagem da empresa ${empresa.nome}`} 
                      key={`${empresa.nome}-foto-${index}`} 
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}