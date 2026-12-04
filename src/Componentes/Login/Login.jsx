import { useState } from 'react';
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import styles from "./Login.module.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    
    const auth = getAuth();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        signInWithEmailAndPassword(auth, email, password)
            .then((UserCredential) => {
                const user = UserCredential.user;

                console.log("Usuario logueado:", user);
                navigate("/");
            })
            .catch((error) => {
                console.error("Error en login:", error.code);
                alert("No se pudo iniciar sesión.");
            });
    }

    return(
        <div className={styles.container}>
            <h2>Iniciar Sesión</h2>
            <form onSubmit={handleLogin} className={styles.formulario}>
                <input 
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                />
                
                <input 
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                />

                <button type='submit'>
                    Iniciar sesión
                </button>
            </form>
        </div>
    );
}

export default Login;