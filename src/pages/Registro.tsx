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

const Registro: React.FC = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleRegister = async (
    event: React.FormEvent
  ) => {
    event.preventDefault();

    setError("");

    if (
      password !== confirmPassword
    ) {
      setError(
        "Las contraseñas no coinciden."
      );

      return;
    }

    if (password.length < 6) {
      setError(
        "La contraseña debe tener mínimo 6 caracteres."
      );

      return;
    }

    setLoading(true);

    try {
      await register(
        name,
        email,
        password
      );

      navigate(
        "/inicio",
        { replace: true }
      );
    } catch (err) {
      console.error(err);

      setError(
        "No fue posible crear la cuenta."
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
              Únete y ayuda a mejorar nuestro campus.
            </p>
          </div>

          <form
            className="auth-card"
            onSubmit={handleRegister}
          >
            <h2>Crear cuenta</h2>

            <label>
              Nombre completo

              <input
                type="text"
                value={name}
                onChange={(event) =>
                  setName(
                    event.target.value
                  )
                }
                required
              />
            </label>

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

            <label>
              Confirmar contraseña

              <input
                type="password"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(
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
                "Crear cuenta"
              )}
            </button>

            <p className="auth-switch">
              ¿Ya tienes una cuenta?{" "}
              <Link to="/login">
                Iniciar sesión
              </Link>
            </p>
          </form>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Registro;