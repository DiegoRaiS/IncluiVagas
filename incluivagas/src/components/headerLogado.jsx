import React, { useState, useEffect, useRef } from 'react'; 
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { signOut } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { IdCard, Search, Briefcase } from 'lucide-react';
import './headerLogado.css';

import logoIncluiVagas from "../assets/Logo.png";

export default function HeaderLogado({ 
  ehTelaInicial = false, 
  pesquisa, 
  setPesquisa, 
  mostrarSugestoes, 
  setMostrarSugestoes, 
  sugestoes = [], 
  irParaEmpresa, 
  pesquisarComEnter 
}) {
  const navigate = useNavigate();
  const [fotoUrl, setFotoUrl] = useState("");
  const [menuAberto, setMenuAberto] = useState(false);
  const containerRef = useRef(null);

  // Efeito para fechar o menu e sugestões ao clicar fora
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setMenuAberto(false);
        if (setMostrarSugestoes) setMostrarSugestoes(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Busca foto de perfil
  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged((user) => {
      if (user) {
        const docRef = doc(db, "usuarios", user.uid);
        const unsubscribeSnapshot = onSnapshot(docRef, (docSnap) => {
          if (docSnap.exists() && docSnap.data().fotoUrl) {
            setFotoUrl(docSnap.data().fotoUrl);
          }
        });
        return () => unsubscribeSnapshot();
      }
    });
    return () => unsubscribeAuth();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  return (
    <header className="cabecalho">
      <div className="header-logo" onClick={() => navigate("/inicio")} style={{ cursor: "pointer" }}>
        <img src={logoIncluiVagas} alt="Logo IncluiVagas" style={{ height: '40px', width: 'auto', objectFit: 'contain' }} />
      </div>

      <form className="area-pesquisa" onSubmit={pesquisarComEnter}>
        <div className="pesquisa">
          <input 
            type="text" 
            placeholder="Pesquisar empresa..." 
            value={pesquisa} 
            onChange={(e) => {
               setPesquisa(e.target.value);
               setMostrarSugestoes(true);
            }}
          />
          <button className="botao-lupa" type="submit"><Search size={24} /></button>
        </div>

        {/* Dropdown de Sugestões */}
        {mostrarSugestoes && sugestoes.length > 0 && (
          <div className="sugestoes">
            {sugestoes.map((empresa) => (
              <button 
                key={empresa.nome} 
                className="sugestao-item" 
                type="button"
                onClick={() => irParaEmpresa(empresa.nome)}
              >
                {empresa.nome}
              </button>
            ))}
          </div>
        )}
      </form>

      <div className="icones">
        {ehTelaInicial ? (
          <button className="icone-card" onClick={() => navigate("/meu-curriculo")}><IdCard size={28} /></button>
        ) : (
          <button className="icone-card" onClick={() => navigate("/inicio")}><Briefcase size={28} /></button>
        )}

        <div className="container-avatar" ref={containerRef}>
          <div className="avatar" title="Meu Perfil" onClick={() => setMenuAberto(!menuAberto)} style={{ cursor: 'pointer' }}>
            {fotoUrl ? <img src={fotoUrl} alt="Perfil" /> : <div className="avatar-placeholder">👤</div>}
          </div>

          {menuAberto && (
            <div className="menu-dropdown">
              <button onClick={() => { navigate('/perfil'); setMenuAberto(false); }}>Meu Perfil</button>
              <button onClick={handleLogout} className="btn-sair">Sair</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}