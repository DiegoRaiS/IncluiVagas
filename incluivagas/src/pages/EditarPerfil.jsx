import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
// Removido o storage, mantendo apenas auth e db
import { auth, db } from '../firebase'; 
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { ChevronLeft, Camera, Plus, Trash2, Link as LinkIcon } from 'lucide-react'; 
import HeaderLogado from "../components/HeaderLogado"; 
import './EditarPerfil.css';

const BANCO_FORMACOES = [
  "Administração", "Análise e Desenvolvimento de Sistemas", "Arquitetura e Urbanismo",
  "Ciência da Computação", "Direito", "Engenharia de Computação", "Engenharia de Software",
  "Sistemas de Informação", "UX/UI Design"
];

const BANCO_IDIOMAS = [
  "Português (Nativo)", "Inglês (Intermediário)", "Inglês (Avançado)", "Espanhol (Fluente)"
];

export default function EditarPerfil() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [pesquisa, setPesquisa] = useState("");
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false); 
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);

  // Estados dos campos de texto do perfil
  const [nome, setNome] = useState("");
  const [formacao, setFormacao] = useState("");
  const [linkComprovanteFormacao, setLinkComprovanteFormacao] = useState(""); // Novo: Link em vez de arquivo
  const [sobreMim, setSobreMim] = useState("");
  
  // Estado da foto (URL padrão ou Base64)
  const [fotoUrl, setFotoUrl] = useState("https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop");

  // Listas dinâmicas de Cursos e Línguas
  const [cursos, setCursos] = useState([]);
  const [novoCurso, setNovoCurso] = useState("");
  const [novoLinkCurso, setNovoLinkCurso] = useState(""); // Novo: Link do certificado
  
  const [linguas, setLinguas] = useState([]);
  const [novaLingua, setNovaLingua] = useState("");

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
          setNome(data.nome || "");
          setFormacao(data.formacao || "");
          setLinkComprovanteFormacao(data.linkComprovanteFormacao || "");
          setSobreMim(data.sobreMim || "");
          if (data.fotoUrl) setFotoUrl(data.fotoUrl);
          
          setCursos(data.cursos || []);
          setLinguas(data.linguas || []);
        }
      } catch (err) {
        console.error("Erro ao buscar dados do perfil:", err);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  // --- ALTERAÇÃO DA FOTO (CONVERSÃO PARA BASE64 NO FIRESTORE) ---
  const handleFotoChange = (e) => {
    const arquivo = e.target.files[0];
    if (arquivo) {
      // Trava de segurança: Limite de ~800KB para não estourar o limite de 1MB do Firestore
      if (arquivo.size > 800 * 1024) {
        alert("A imagem é muito pesada! Por favor, escolha uma foto com menos de 800KB.");
        e.target.value = null;
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        // O reader.result é o código de texto gigante (Base64) da imagem
        setFotoUrl(reader.result); 
      };
      reader.readAsDataURL(arquivo); // Inicia a conversão
    }
  };

  // --- LÓGICA DE CURSOS (TEXTO E LINK DIRETO) ---
  const handleClickAdicionarCurso = () => {
    if (novoCurso.trim() === "") {
      alert("Por favor, digite o nome do curso ou certificado.");
      return;
    }

    setCursos([...cursos, {
      nome: novoCurso.trim(),
      link: novoLinkCurso.trim()
    }]);

    setNovoCurso("");
    setNovoLinkCurso("");
  };

  const removerCurso = (indexParaRemover) => {
    setCursos(cursos.filter((_, index) => index !== indexParaRemover));
  };

  // --- LÓGICA DE IDIOMAS ---
  const adicionarLinguaDireto = () => {
    if (novaLingua.trim() !== "") {
      setLinguas([...linguas, novaLingua.trim()]);
      setNovaLingua("");
    }
  };

  const removerLingua = (indexParaRemover) => {
    setLinguas(linguas.filter((_, index) => index !== indexParaRemover));
  };

  // --- SALVAR TUDO APENAS NO FIRESTORE ---
  const handleSalvarPerfil = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return;

    setSalvando(true);

    try {
      const docRef = doc(db, "usuarios", user.uid);
      
      await setDoc(docRef, {
        nome: nome,
        formacao: formacao,
        linkComprovanteFormacao: linkComprovanteFormacao,
        sobreMim: sobreMim,
        fotoUrl: fotoUrl, // Salva o Base64 ou URL padrão direto
        cursos: cursos,
        linguas: linguas
      }, { merge: true });
      
      navigate('/perfil');
    } catch (err) {
      console.error("ERRO DETECTADO:", err);
      alert("Ocorreu um erro ao salvar as alterações: " + err.message);
    } finally {
      setSalvando(false);
    }
  };

  if (loading) {
    return (
      <div className="edit-perfil-pagina">
        <p className="edit-perfil-loading" style={{ color: 'white', textAlign: 'center', marginTop: '50px' }}>Carregando dados...</p>
      </div>
    );
  }

  return (
    <div className="edit-perfil-pagina">
      
      <HeaderLogado 
        pesquisa={pesquisa}
        setPesquisa={setPesquisa}
        mostrarSugestoes={mostrarSugestoes}
        setMostrarSugestoes={setMostrarSugestoes}
        sugestoes={[]}
        irParaEmpresa={(nome) => navigate(`/empresa/${nome}`)}
      />

      <main className="edit-perfil-conteudo">
        <button className="edit-perfil-btn-voltar" type="button" onClick={() => navigate("/perfil")}>
          <ChevronLeft size={20} strokeWidth={3} /> VOLTAR
        </button>

        <div className="edit-perfil-container-azul">
          <h1 className="edit-perfil-titulo-principal">Configuração do Meu Perfil Profissional</h1>
          <p className="edit-perfil-subtitulo">Ajuste as informações que serão exibidas em seu resumo público de candidato.</p>

          <form onSubmit={handleSalvarPerfil} className="edit-perfil-formulario">
            
            {/* FOTO DE PERFIL */}
            <div className="edit-perfil-secao-foto">
              <div className="edit-perfil-avatar-container">
                <img src={fotoUrl} alt="Visualização do Perfil" className="edit-perfil-img-preview" />
                <button type="button" className="edit-perfil-btn-camera" onClick={() => fileInputRef.current.click()}>
                  <Camera size={18} color="#ffffff" />
                </button>
                <input type="file" ref={fileInputRef} onChange={handleFotoChange} accept="image/*" style={{ display: 'none' }} />
              </div>
              <span className="edit-perfil-txt-foto">Clique na câmera para alterar a foto do perfil (Máx: 800KB)</span>
            </div>

            {/* NOME COMPLETO */}
            <div className="edit-perfil-grupo-input">
              <label>Nome Completo:</label>
              <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome completo" required />
            </div>

            {/* FORMAÇÃO ACADÊMICA + LINK DO COMPROVANTE */}
            <div className="edit-perfil-grupo-lista">
              <label>Formação Acadêmica e Link do Comprovante (Opcional):</label>
              <div className="edit-perfil-input-row" style={{ display: 'flex', gap: '10px' }}>
                <input 
                  type="text" 
                  value={formacao} 
                  onChange={(e) => setFormacao(e.target.value)} 
                  placeholder="Ex: Ciência da Computação" 
                  list="formacoes-list"
                  autoComplete="off"
                  style={{ flex: 1 }}
                />
                <datalist id="formacoes-list">
                  {BANCO_FORMACOES.map((curso, index) => <option key={index} value={curso} />)}
                </datalist>
                
                <input 
                  type="url" 
                  value={linkComprovanteFormacao} 
                  onChange={(e) => setLinkComprovanteFormacao(e.target.value)} 
                  placeholder="Link do Comprovante (ex: Google Drive)" 
                  style={{ flex: 1 }}
                />
              </div>
            </div>

            {/* CURSOS E CERTIFICADOS */}
            <div className="edit-perfil-grupo-lista">
              <label>Cursos e Certificados (Adicione o nome e um link opcional):</label>
              <div className="edit-perfil-input-row" style={{ display: 'flex', gap: '10px' }}>
                <input type="text" value={novoCurso} onChange={(e) => setNovoCurso(e.target.value)} placeholder="Ex: Python Avançado, UX Design" style={{ flex: 1 }} />
                <input type="url" value={novoLinkCurso} onChange={(e) => setNovoLinkCurso(e.target.value)} placeholder="Link do Certificado (Opcional)" style={{ flex: 1 }} />
                
                <button type="button" className="edit-perfil-btn-add" onClick={handleClickAdicionarCurso} title="Adicionar Curso">
                  <Plus size={20} />
                </button>
              </div>
              
              <div className="edit-perfil-tags-preview">
                {cursos.map((curso, idx) => (
                  <span key={idx} className="edit-perfil-tag-item curso-tag-doc">
                    <div className="curso-tag-info">
                      <span className="curso-tag-nome">{typeof curso === 'object' ? curso.nome : curso}</span>
                      {curso.link && (
                        <a href={curso.link} target="_blank" rel="noreferrer" className="curso-tag-anexo" style={{textDecoration: 'underline'}}>
                          <LinkIcon size={12} /> Acessar Certificado
                        </a>
                      )}
                    </div>
                    <button type="button" onClick={() => removerCurso(idx)} className="edit-perfil-btn-del-tag">
                      <Trash2 size={12} />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* LÍNGUAS E IDIOMAS */}
            <div className="edit-perfil-grupo-lista">
              <label>Línguas e Idiomas:</label>
              <div className="edit-perfil-input-row">
                <input type="text" value={novaLingua} onChange={(e) => setNovaLingua(e.target.value)} placeholder="Ex: Inglês (Intermediário)..." list="idiomas-list" autoComplete="off" />
                <datalist id="idiomas-list">
                  {BANCO_IDIOMAS.map((idioma, index) => <option key={index} value={idioma} />)}
                </datalist>
                <button type="button" className="edit-perfil-btn-add" onClick={adicionarLinguaDireto}><Plus size={20} /></button>
              </div>
              <div className="edit-perfil-tags-preview">
                {linguas.map((lingua, idx) => (
                  <span key={idx} className="edit-perfil-tag-item idiom-tag">
                    {typeof lingua === 'object' ? lingua.nome : lingua}
                    <button type="button" onClick={() => removerLingua(idx)} className="edit-perfil-btn-del-tag"><Trash2 size={12} /></button>
                  </span>
                ))}
              </div>
            </div>

            {/* SOBRE MIM */}
            <div className="edit-perfil-grupo-input">
              <label>Sobre mim (Breve descrição):</label>
              <textarea rows="5" value={sobreMim} onChange={(e) => setSobreMim(e.target.value)} placeholder="Fale um pouco sobre você..." />
            </div>

            {/* BOTÕES DE AÇÃO */}
            <div className="edit-perfil-botoes-acao">
              <button type="button" className="edit-perfil-btn-cancelar" onClick={() => navigate('/perfil')}>CANCELAR</button>
              <button type="submit" className="edit-perfil-btn-salvar" disabled={salvando}>
                {salvando ? "SALVANDO..." : "SALVAR ALTERAÇÕES"}
              </button>
            </div>

          </form>
        </div>
      </main>
    </div>
  );
}