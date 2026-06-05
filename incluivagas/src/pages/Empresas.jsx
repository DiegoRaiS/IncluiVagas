import React from "react";
import { Link } from "react-router-dom";
import "./Empresas.css";

// Importando a imagem correta da sua pasta assets para o lado direito
import imagemEmpresa from "../assets/EmpresasImagem.jpeg";

function Empresas() {
  return (
    <div className="empresas-wrapper">
      <div className="main-page-wrapper theme-gradient">
        {/* Mantendo as mesmas ondas decorativas no fundo para consistência de design */}
        <div className="bg-shape-top"></div>
        <div className="bg-shape-bottom"></div>

        <div className="empresas-page-content">
          <section className="empresas-section-title">
            <h1>VEJA ABAIXO AS EMPRESAS PARCEIRAS!</h1>
          </section>

          <section className="hero-grid-layout">
            {/* Lado Esquerdo: Lista de Empresas */}
            <div className="hero-text-side">
              <div className="companies-header-row">
                <div className="company-badge-icon">🏢</div>
                <div>
                  <h2 className="companies-main-subtitle">EMPRESAS PARCEIRAS</h2>
                  <p className="ficticious-alert-text">As empresas citadas são fictícias</p>
                </div>
              </div>

              <ul className="companies-bullet-list">
                <li>Coppardi –</li>
                <li>Curnnal –</li>
                <li>Ackevane –</li>
                <li>...</li>
              </ul>

              <div className="companies-footer-actions">
                <h3 className="interest-prompt-text">Se interessou em alguma?</h3>
                <p className="login-instruction-text">
                  Faça o <Link to="/login" className="login-inline-link">Login</Link> e entre em contato!
                </p>
              </div>
            </div>

            {/* Lado Direito: Imagem Real Importada */}
            <div className="hero-image-side">
              <img 
                src={imagemEmpresa} 
                alt="Ilustração de inclusão com cadeirante" 
                className="hero-display-img" 
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Empresas;