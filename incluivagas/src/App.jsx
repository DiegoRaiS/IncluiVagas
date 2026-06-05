import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase'; 

// Importação do componente global do cabeçalho antigo
import Header from './components/Header';

// Importação de todas as páginas do sistema
import Home from './pages/Home';
import Empresas from './pages/Empresas'; 
import Cadastro from './pages/Cadastro';
import Login from './pages/Login';
import TelaInicial from './pages/TelaInicial'; 
import Servicos from './pages/Servicos';      
import SaibaMais from './pages/SaibaMais';    
import DadosPessoais from './pages/DadosPessoais'; 
import Perfil from './pages/Perfil'; 
import EditarPerfil from './pages/EditarPerfil'; 
import MeuCurriculo from './pages/MeuCurriculo'; 

// IMPORTAÇÃO DA PÁGINA DE ENVIO DE CURRÍCULO
import EnviarCurriculo from './pages/EnviarCurriculo';

// IMPORTAÇÕES DOS ARQUIVOS ESPECÍFICOS DE CADA EMPRESA
import Coppardi from './pages/Coppardi';
import TechNova from './pages/TechNova';
import BlueTech from './pages/BlueTech';
import InovaRH from './pages/InovaRH';      
import DataPrime from './pages/DataPrime';  
import FutureJobs from './pages/FutureJobs'; 

// Sub-componente de layout para agrupar as páginas que USAM o Header antigo
const LayoutPublico = () => {
  return (
    <>
      <Header /> 
      <Outlet /> 
    </>
  );
};

function App() {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  // Monitora o estado da sessão do usuário no Firebase
  useEffect(() => {
    const desinscrever = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUsuario(user); 
      } else {
        setUsuario(null); 
      }
      setCarregando(false);
    });

    return () => desinscrever();
  }, []);

  if (carregando) {
    return <div style={{ background: '#030a16', minHeight: '100vh' }}></div>;
  }

  return (
    <Router>
      <Routes>
        
        {/* 1. ROTAS PÚBLICAS */}
        <Route element={<LayoutPublico />}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/empresas" element={<Empresas />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/saibamais" element={<SaibaMais />} />
          
          <Route path="/login" element={usuario ? <Navigate to="/inicio" /> : <Login />} />
          <Route path="/cadastro" element={usuario ? <Navigate to="/inicio" /> : <Cadastro />} />
        </Route>

        {/* 2. ROTAS PRIVADAS / PÓS-LOGIN */}
        <Route path="/inicio" element={usuario ? <TelaInicial /> : <Navigate to="/login" />} /> 
        
        {/* Rota dinâmica que recebe o ID da empresa */}
        <Route path="/enviar-curriculo/:empresaId" element={usuario ? <EnviarCurriculo /> : <Navigate to="/login" />} />

        {/* ROTAS ESPECÍFICAS DE CADA EMPRESA (Protegidas por autenticação) */}
        <Route path="/empresa/Coppardi" element={usuario ? <Coppardi /> : <Navigate to="/login" />} />
        <Route path="/empresa/TechNova" element={usuario ? <TechNova /> : <Navigate to="/login" />} />
       <Route path="/empresa/BlueTech" element={usuario ? <BlueTech /> : <Navigate to="/login" />} />
        <Route path="/empresa/InovaRH" element={usuario ? <InovaRH /> : <Navigate to="/login" />} />       
        <Route path="/empresa/DataPrime" element={usuario ? <DataPrime /> : <Navigate to="/login" />} />   
        <Route path="/empresa/FutureJobs" element={usuario ? <FutureJobs /> : <Navigate to="/login" />} />

        {/* ROTAS DO PERFIL E CURRÍCULO */}
        <Route path="/perfil" element={usuario ? <Perfil /> : <Navigate to="/login" />} />
        <Route path="/configurar-perfil" element={usuario ? <EditarPerfil /> : <Navigate to="/login" />} />
        <Route path="/dados-pessoais" element={usuario ? <DadosPessoais /> : <Navigate to="/login" />} />
        <Route path="/meu-curriculo" element={usuario ? <MeuCurriculo /> : <Navigate to="/login" />} />

        {/* 3. ROTA 404 FALLBACK (PÁGINA NÃO ENCONTRADA) */}
        <Route path="*" element={
          <div style={{ background: '#030a16', minHeight: '100vh', color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' }}>
            <h1 style={{ fontSize: '3rem', color: '#4ed3e5', marginBottom: '10px' }}>404</h1>
            <h2>Página Não Encontrada</h2>
            <p style={{ color: '#9cdbe6', marginTop: '10px', marginBottom: '30px' }}>
              A página que você está procurando não existe ou ainda está em desenvolvimento.
            </p>
            <a href="/" style={{ padding: '10px 20px', backgroundColor: '#11b9c8', color: 'white', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold' }}>
              Voltar para o Início
            </a>
          </div>
        } />

      </Routes>
    </Router>
  );
}

export default App;