import React from 'react';
import { Link } from 'react-router-dom';
import './header.css';

// Importando a nova logo que você adicionou na pasta assets
import logoIncluiVagas from '../assets/Logo.png'; 

export default function Header() {
  return (
    <header className="main-header">
      <div className="header-container">
        {/* Logo linkada para voltar para a Home ao clicar */}
        <Link to="/" className="header-logo-link">
          <img 
            src={logoIncluiVagas} 
            alt="Logo IncluiVagas" 
            className="header-logo-img" 
          />
        </Link>

        {/* Menu de Navegação padronizado e com links funcionais */}
        <nav className="header-nav">
          <Link to="/" className="nav-item">HOME</Link>
          <Link to="/empresas" className="nav-item">EMPRESAS</Link>
          <Link to="/servicos" className="nav-item">SERVIÇOS</Link>
          <Link to="/login" className="btn-login-header">LOGIN</Link>
        </nav>
      </div>
    </header>
  );
}