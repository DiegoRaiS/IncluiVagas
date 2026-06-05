import React from "react";
import { Link } from "react-router-dom";
import PeopleImg from "../assets/People.jpeg";
import CadeiranteImg from "../assets/Cadeirante.jpeg";
import MaletaImg from "../assets/Maleta.jpeg";
import "./SaibaMais.css";

function SaibaMais() {
  return (
    <div className="main-page-wrapper theme-gradient">
      {/* Elementos fluídos de fundo para manter a consistência com a Home */}
      <div className="bg-shape-top"></div>
      <div className="bg-shape-bottom"></div>

      <div className="saibamais-inner">
        {/* Barra superior com o botão Voltar alinhado à esquerda */}
        <div className="voltar-bar-layout">
          <Link to="/" className="voltar-btn-link">
            <span className="arrow-icon">❮</span> VOLTAR
          </Link>
        </div>

        {/* Grade de 3 Colunas contendo os Cards */}
        <main className="saibamais-cards-grid">
          
          {/* Card 1: Quem Somos */}
          <section className="info-profile-card">
            <div className="card-image-circle-container">
              <img src={PeopleImg} alt="Quem Somos" />
            </div>
            <h2>QUEM SOMOS</h2>
            <p>
              Somos um grupo dedicado a impulsionar a inclusão de Pessoas com Deficiência (PcDs) no mercado de trabalho. 
              Acreditamos no valor da diversidade humana e, sob a liderança de James Aires, Diego Rai e Marcell Praciano, 
              trabalhamos diariamente para garantir que nossa plataforma conecte talentos a oportunidades reais.
            </p>
          </section>

          {/* Card 2: Direitos */}
          <section className="info-profile-card">
            <div className="card-image-circle-container">
              <img src={CadeiranteImg} alt="Direitos" />
            </div>
            <h2>DIREITOS</h2>
            <p>
              Apoiados na Lei de Cotas no Brasil, que estabelece a reserva de vagas para PcDs em empresas, atuamos como uma ponte estratégica. 
              Nosso objetivo é colaborar com empresas parceiras e instituições para identificar e oferecer as melhores posições, 
              respeitando as aspirações e as necessidades de cada trabalhador.
            </p>
          </section>

          {/* Card 3: Empresa */}
          <section className="info-profile-card">
            <div className="card-image-circle-container">
              <img src={MaletaImg} alt="Empresa" />
            </div>
            <h2>EMPRESA</h2>
            <p>
              Nossa missão é facilitar o encontro entre profissionais com deficiência e empresas que realmente valorizam a inclusão. 
              Por meio de uma plataforma intuitiva e acessível, oferecemos ferramentas para a criação de perfis e busca de vagas personalizadas, 
              focando sempre nas competências e no potencial de cada usuário.
            </p>
          </section>

        </main>
      </div>
    </div>
  );
}

export default SaibaMais;