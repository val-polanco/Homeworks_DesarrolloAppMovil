import {
  IonContent,
  IonPage,
  IonSpinner,
} from "@ionic/react";

import {
  useState,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import "./Auth.css";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleLogin = async (
    event: React.FormEvent
  ) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login(email, password);

      navigate(
        "/inicio",
        { replace: true }
      );
    } catch (err) {
      console.error(err);

      setError(
        "Correo o contraseña incorrectos."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent
        fullscreen
        className="auth-page"
      >
        <div className="auth-container">

          <div className="auth-brand">
            <div className="auth-logo">
              UAO
            </div>

            <h1>UAO Connect</h1>

            <p>
              Reporta. Ubica. Mejora tu campus.
            </p>
          </div>

          <form
            className="auth-card"
            onSubmit={handleLogin}
          >
            <h2>Iniciar sesión</h2>

            <label>
              Correo electrónico

              <input
                type="email"
                value={email}
                onChange={(event) =>
                  setEmail(
                    event.target.value
                  )
                }
                required
              />
            </label>

            <label>
              Contraseña

              <input
                type="password"
                value={password}
                onChange={(event) =>
                  setPassword(
                    event.target.value
                  )
                }
                required
              />
            </label>

            {error && (
              <p className="auth-error">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? (
                <IonSpinner name="crescent" />
              ) : (
                "Iniciar sesión"
              )}
            </button>

            <p className="auth-switch">
              ¿No tienes una cuenta?{" "}
              <Link to="/registro">
                Crear cuenta
              </Link>
            </p>
          </form>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login;