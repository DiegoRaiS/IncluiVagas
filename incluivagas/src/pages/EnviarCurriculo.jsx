import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { auth, db, storage } from '../firebase'; 
import { doc, getDoc, addDoc, collection } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'; 
import HeaderLogado from '../components/headerLogado'; 
import './EnviarCurriculo.css';

const getInitials = (nome) => {
  if (!nome) return '?';
  const parts = nome.trim().split(' ');
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const capitalizar = (str) => {
  if (!str) return '';
  return str.replace(/\b\w/g, c => c.toUpperCase());
};

export default function EnviarCurriculo() {
  const navigate = useNavigate();
  const { empresaId } = useParams();
  const [userData, setUserData] = useState(null);
  const [mensagem, setMensagem] = useState('');
  const [arquivo, setArquivo] = useState(null); 
  const [loading, setLoading] = useState(true);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    let active = true;
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        if (active) setLoading(false);
        navigate('/login');
        return;
      }
      try {
        const docRef = doc(db, "usuarios", user.uid);
        const docSnap = await getDoc(docRef);
        if (active && docSnap.exists()) {
          setUserData(docSnap.data());
        }
      } catch (err) {
        console.error("Erro ao buscar dados do usuário:", err);
      } finally {
        if (active) setLoading(false);
      }
    });
    return () => { active = false; unsubscribe(); };
  }, [navigate]);

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setArquivo(e.target.files[0]);
    }
  };

  const handleEnviar = async () => {
    const user = auth.currentUser;
    if (!user) { navigate('/login'); return; }

    setEnviando(true);
    try {
      let arquivoUrl = "";

      if (arquivo) {
        const fileRef = ref(storage, `curriculos/${user.uid}_${arquivo.name}`);
        await uploadBytes(fileRef, arquivo);
        arquivoUrl = await getDownloadURL(fileRef);
      }

      await addDoc(collection(db, "candidaturas"), {
        usuarioId: user.uid,
        empresaId: empresaId,
        mensagem: mensagem,
        currículoUrl: arquivoUrl, 
        timestamp: new Date(),
        status: "enviado"
      });

      alert("Currículo e documento enviados com sucesso!");
      navigate(-1);
    } catch (error) {
      console.error("Erro ao enviar candidatura:", error);
      alert("Erro ao enviar: " + error.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="enviar-container">
      <HeaderLogado />

      <div className="enviar-header">
        <button type="button" className="btn-voltar" onClick={() => navigate(-1)}>❮ VOLTAR</button>
        <div style={{ flex: 1 }}></div>
      </div>

      {loading ? (
        <p className="enviar-loading">Carregando...</p>
      ) : (
        <div className="enviar-card">

          <h2 className="enviar-empresa-nome">{capitalizar(empresaId)}</h2>
          <hr className="enviar-divider" />
          
          <h3 className="enviar-secao-titulo">Seus dados que serão enviados</h3>

          <div className="enviar-user-row">
            <div className="enviar-avatar-circle">
              <span className="enviar-avatar-initials">{getInitials(userData?.nome)}</span>
            </div>
            <div>
              <p className="enviar-user-nome">{userData?.nome || '—'}</p>
              <p className="enviar-user-sub">{userData?.formacao || '—'}</p>
            </div>
          </div>

          {/* Cursos */}
          <div className="enviar-field-group">
            <span className="enviar-field-label">Cursos &amp; Certificados</span>
            <div className="enviar-tags">
              {(userData?.cursos || []).length > 0
                ? userData.cursos.map((curso, idx) => {
                    const nomeCurso = typeof curso === 'object' ? curso.nome : curso;
                    return (
                      <span key={nomeCurso || idx} className="enviar-tag">
                        {nomeCurso}
                      </span>
                    );
                  })
                : <span className="enviar-tag-empty">Nenhum cadastrado</span>
              }
            </div>
          </div>

          {/* Línguas */}
          <div className="enviar-field-group">
            <span className="enviar-field-label">Línguas</span>
            <div className="enviar-tags">
              {(userData?.linguas || []).length > 0
                ? userData.linguas.map((l) => (
                    <span key={typeof l === 'object' ? l.nome : l} className="enviar-tag">
                      {typeof l === 'object' ? l.nome : l}
                    </span>
                  ))
                : <span className="enviar-tag-empty">Nenhuma cadastrada</span>
              }
            </div>
          </div>

          {/* Sobre mim */}
          <div className="enviar-field-group">
            <span className="enviar-field-label">Sobre mim</span>
            <p className="enviar-sobre-texto">
              {(() => {
                const texto = userData?.sobreMim || '';
                if (texto.length > 150) return texto.substring(0, 150) + '...';
                return texto || '—';
              })()}
            </p>
          </div>

          <hr className="enviar-divider" />

          {/* CAMPO DE UPLOAD CUSTOMIZADO (ÚNICO) */}
          <div className="enviar-field-group">
            <span className="enviar-field-label">Anexar documento de currículo (PDF, Docx)</span>
            
            <label htmlFor="input-documento" className="enviar-file-label-btn">
              {arquivo ? (
                <span className="enviar-file-name">📎 {arquivo.name}</span>
              ) : (
                <span className="enviar-file-placeholder">Escolha um arquivo...</span>
              )}
              <span className="enviar-file-addon">Procurar</span>
            </label>

            <input 
              id="input-documento"
              type="file" 
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="enviar-file-input"
            />
          </div>

          {/* MENSAGEM PARA A EMPRESA (RECUPERADO) */}
          <div className="enviar-field-group">
            <label className="enviar-field-label" htmlFor="mensagem-empresa">
              Mensagem para a empresa (opcional)
            </label>
            <textarea
              id="mensagem-empresa"
              className="enviar-textarea"
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              placeholder="Escreva uma mensagem para a empresa (opcional)..."
              rows="4"
            />
          </div>

          <div className="enviar-actions">
            <button
              className="btn-enviar-curriculo"
              onClick={handleEnviar}
              disabled={enviando}
            >
              {enviando ? 'Enviando...' : '📄 ENVIAR CURRÍCULO'}
            </button>
            <button
              type="button"
              className="btn-cancelar-envio"
              onClick={() => navigate(-1)}
            >
              CANCELAR
            </button>
          </div>

        </div>
      )}
    </div>
  );
}