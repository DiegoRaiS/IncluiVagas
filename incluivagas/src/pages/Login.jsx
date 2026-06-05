import "./Login.css";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { Link, useNavigate } from 'react-router-dom';

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    async function fazerLogin() {
        try {
            const usuario = await signInWithEmailAndPassword(
                auth,
                email,
                senha
            );

            alert("Login realizado!");
            console.log(usuario.user.email);
            
            navigate('/inicio');

        } catch (erro) {
            if (erro.code === "auth/invalid-credential") {
                alert("Email ou senha incorretos");
            }
            else {
                alert("Erro ao fazer login");
            }
            console.log(erro);
        }
    }

    return (
        <div className="container">
            {/* A antiga .navbar interna foi removida daqui, pois o Header global já cobre essa função */}

            <div className="login-box">
                <div className="user-icon">
                    👤
                </div>

                <input
                    type="email"
                    placeholder="Digite seu email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Digite sua senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                />

                <div className="options">
                    <label>
                        <input type="checkbox" style={{ marginRight: '5px' }} />
                        Lembrar usuário
                    </label>
                </div>

                <button onClick={fazerLogin}>
                    LOGIN
                </button>

                <p className="cadastro-texto">
                    Não é cadastrado? <Link to="/cadastro" style={{ color: '#63eaff', textDecoration: 'none', fontWeight: 'bold' }}>Registrar-se</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;