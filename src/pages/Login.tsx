import {
  IonContent,
  IonPage,
  IonSpinner,
} from "@ionic/react";

import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { supabase } from "../services/supabase";

import "./Auth.css";

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleLogin = async (
    event: React.FormEvent
  ) => {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      const { error } =
        await supabase.auth
          .signInWithPassword({
            email: email.trim(),
            password,
          });

      if (error) {
        throw error;
      }

      navigate("/mapa", {
        replace: true,
      });

    } catch (error: any) {
      console.error(error);

      setError(
        error?.message ??
          "No se pudo iniciar sesión."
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
        <div className="auth-background">

          <div className="auth-glow glow-one" />
          <div className="auth-glow glow-two" />

          <main className="auth-card">

            <div className="brand">

              <div className="brand-icon">
                CW
              </div>

              <div>
                <h1>
                  CampusWatch
                </h1>

                <p>
                  Reporta. Ubica. Cuida tu campus.
                </p>
              </div>

            </div>

            <div className="auth-heading">

              <span>
                BIENVENIDO
              </span>

              <h2>
                Iniciar sesión
              </h2>

              <p>
                Accede al mapa y consulta
                los reportes.
              </p>

            </div>

            <form
              className="auth-form"
              onSubmit={handleLogin}
            >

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
                  placeholder="correo@ejemplo.com"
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
                  placeholder="••••••••"
                />
              </label>

              {error && (
                <div className="auth-error">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="auth-button"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <IonSpinner
                      name="crescent"
                    />
                    Ingresando...
                  </>
                ) : (
                  "Ingresar"
                )}
              </button>

            </form>

            <p className="auth-switch">
              ¿No tienes cuenta?

              <Link to="/registro">
                Crear cuenta
              </Link>
            </p>

          </main>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login;