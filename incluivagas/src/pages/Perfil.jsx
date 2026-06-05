import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { signOut } from 'firebase/auth'; // Importação necessária
import { doc, getDoc } from 'firebase/firestore';
import { ChevronLeft, FileText, LogOut } from 'lucide-react'; // Ícone LogOut adicionado
import HeaderLogado from "../components/HeaderLogado";
import './Perfil.css';

export default function Perfil() {
  const navigate = useNavigate();
  const [pesquisa, setPesquisa] = useState("");
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false);
  
  const [userData, setUserData] = useState({
    nome: '',
    cidade: '',
    estado: '',
    dataNascimento: '',
    formacao: '',
    deficiencia: 'PCD', 
    fotoUrl: '', 
    cursos: [],
    linguas: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        navigate('/login');
        return;
      }
      try {
        const docRef = doc(db, "usuarios", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setUserData({
            nome: data.nome || 'Usuário',
            cidade: data.cidade || '',
            estado: data.estado || '',
            dataNascimento: data.dataNascimento || '',
            formacao: data.formacao || '',
            deficiencia: data.situacao || 'PCD',
            fotoUrl: data.fotoUrl || "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
            cursos: data.cursos || [],
            linguas: data.linguas || []
          });
        }
      } catch (err) {
        console.error("Erro ao carregar dados do perfil:", err);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error("Erro ao desconectar:", error);
    }
  };

  const calcularIdade = (dataNasc) => {
    if (!dataNasc) return '';
    const hoje = new Date();
    const nasc = new Date(dataNasc);
    let idade = hoje.getFullYear() - nasc.getFullYear();
    const m = hoje.getMonth() - nasc.getMonth();
    if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) {
      idade--; // Corrigido aqui
    }
    return `, ${idade} anos`;
  };

  if (loading) {
    return (
      <div className="perfil-pagina">
        <p className="perfil-loading">Carregando perfil...</p>
      </div>
    );
  }

  return (
    <div className="perfil-pagina">
      <HeaderLogado 
        pesquisa={pesquisa}
        setPesquisa={setPesquisa}
        mostrarSugestoes={mostrarSugestoes}
        setMostrarSugestoes={setMostrarSugestoes}
        sugestoes={[]}
        irParaEmpresa={(nome) => navigate(`/empresa/${nome}`)}
      />

      <main className="perfil-conteudo">
        <button className="perfil-btn-voltar" type="button" onClick={() => navigate("/inicio")}>
          <ChevronLeft size={20} strokeWidth={3} />
          VOLTAR
        </button>

        <div className="perfil-card">
          <div className="perfil-avatar-wrapper">
            <img 
              src={userData.fotoUrl} 
              alt="Foto do Usuário" 
              className="perfil-avatar-imagem-principal"
            />
          </div>

          <h1 className="perfil-nome">
            {userData.nome}{calcularIdade(userData.dataNascimento)}
          </h1>
          
          <p className="perfil-localizacao">
            {userData.cidade && userData.estado ? `${userData.cidade}, ${userData.estado}` : "Localização não informada"}
          </p>

          <div className="perfil-tags-row">
            {userData.formacao && (<div className="perfil-tag">{userData.formacao}</div>)}
            <div className="perfil-tag tag-destaque">{userData.deficiencia}</div>
          </div>

          {userData.linguas.length > 0 && (
            <div className="perfil-secao-detalhes">
              <h3>Idiomas e Fluência</h3>
              <div className="perfil-tags-row" style={{ marginTop: '5px', justifyContent: 'center' }}>
                {userData.linguas.map((lingua, idx) => {
                  const nomeLingua = typeof lingua === 'object' ? lingua.nome : lingua;
                  return (
                    <div key={nomeLingua || idx} className="perfil-tag" style={{ backgroundColor: 'rgba(78, 211, 229, 0.15)', borderColor: '#4ed3e5' }}>
                      {nomeLingua}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {userData.cursos.length > 0 && (
            <div className="perfil-secao-detalhes">
              <h3>Cursos e Certificados</h3>
              <div className="perfil-lista-tags-internas">
                {userData.cursos.map((curso, idx) => {
                  const nomeCurso = typeof curso === 'object' ? curso.nome : curso;
                  return (
                    <div key={nomeCurso || idx} className="perfil-item-tag-doc">
                      <span className="nome-item">{nomeCurso}</span>
                      {curso.documento && curso.documento !== "Sem documento" && (
                        <span className="doc-anexo"><FileText size={12} /> {curso.documento}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="perfil-menu-options" style={{ marginTop: '25px' }}>
            <button type="button" className="perfil-menu-item item-destaque-config" onClick={() => navigate('/configurar-perfil')}>
              <div className="menu-item-left">
                <span className="menu-icon-pessoal">⚙️</span>
                <span className="menu-text" style={{ fontWeight: '600' }}>Editar Painel Profissional</span>
              </div>
              <span className="menu-arrow">❯</span>
            </button>

            <button type="button" className="perfil-menu-item" onClick={() => navigate('/dados-pessoais')}>
              <div className="menu-item-left">
                <span className="menu-icon-pessoal">👤</span>
                <span className="menu-text">Informações Pessoais</span>
              </div>
              <span className="menu-arrow">❯</span>
            </button>

            <button type="button" className="perfil-menu-item" onClick={() => navigate('/meu-curriculo')}>
              <div className="menu-item-left">
                <span className="menu-icon-pessoal">📄</span>
                <span className="menu-text">Meu Currículo</span>
              </div>
              <span className="menu-arrow">❯</span>
            </button>

            {/* BOTÃO DE DESCONECTAR */}
            <button type="button" className="perfil-menu-item btn-desconectar" onClick={handleLogout}>
              <div className="menu-item-left">
                <span className="menu-icon-pessoal"><LogOut size={20} /></span>
                <span className="menu-text">Desconectar</span>
              </div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}