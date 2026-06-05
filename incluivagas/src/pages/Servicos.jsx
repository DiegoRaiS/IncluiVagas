import React from "react";
import "./Servicos.css";
import { Mail, Phone } from "lucide-react";

// Importações corrigidas com base na sua pasta assets (Maiúsculas e extensão .png)
import gmailIcon from "../assets/Gmail.png"; 
import whatsappIcon from "../assets/Whatsapp.png"; 

export default function Servicos() {
  return (
    <div className="main-page-wrapper theme-gradient">
      {/* Elementos decorativos de fundo para manter o padrão do site */}
      <div className="bg-shape-top"></div>
      <div className="bg-shape-bottom"></div>

      <div className="servicos-inner-content">
        
        {/* Faixa de Título Superior */}
        <section className="servicos-header-bar">
          <h2>PRECISA DE AJUDA?</h2>
        </section>

        {/* Área dos Cards de Contato */}
        <section className="servicos-cards-container">
          
          {/* Card de E-mail */}
          <div className="servicos-contact-card">
            <div className="servicos-circle-icon">
              <Mail size={40} strokeWidth={1.5} />
            </div>
            <h3>MENSAGEM</h3>
            <div className="servicos-detail-row">
              <img src={gmailIcon} alt="Gmail" className="contact-logo" />
              <span>incluievagas@gmail.com</span>
            </div>
          </div>

          {/* Card de WhatsApp */}
          <div className="servicos-contact-card">
            <div className="servicos-circle-icon">
              <Phone size={40} strokeWidth={1.5} />
            </div>
            <h3>ENTRE EM CONTATO</h3>
            <div className="servicos-detail-row">
              <img src={whatsappIcon} alt="WhatsApp" className="contact-logo" />
              <span>(85) 98970-0827</span>
            </div>
          </div>

        </section>
      </div>
    </div>
  );
}