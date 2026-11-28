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

const Registro: React.FC = () => {
  const navigate = useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleRegister = async (
    event: React.FormEvent
  ) => {
    event.preventDefault();

    if (
      !name ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      setError(
        "Completa todos los campos."
      );
      return;
    }

    if (password.length < 6) {
      setError(
        "La contraseña debe tener mínimo 6 caracteres."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError(
        "Las contraseñas no coinciden."
      );
      return;
    }

    try {
      setLoading(true);
      setError("");

      const { error } =
        await supabase.auth.signUp({
          email: email.trim(),
          password,

          options: {
            data: {
              display_name:
                name.trim(),
            },
          },
        });

      if (error) {
        throw error;
      }

      navigate("/login", {
        replace: true,
      });

    } catch (error: any) {
      console.error(error);

      setError(
        error?.message ??
          "No se pudo crear la cuenta."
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
                NUEVA CUENTA
              </span>

              <h2>
                Crear cuenta
              </h2>

              <p>
                Regístrate para comenzar
                a reportar.
              </p>

            </div>

            <form
              className="auth-form"
              onSubmit={handleRegister}
            >

              <label>
                Nombre completo

                <input
                  value={name}
                  onChange={(event) =>
                    setName(
                      event.target.value
                    )
                  }
                  placeholder="Tu nombre"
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
                  placeholder="Mínimo 6 caracteres"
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
                  placeholder="Repite la contraseña"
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
                    Creando...
                  </>
                ) : (
                  "Crear cuenta"
                )}
              </button>

            </form>

            <p className="auth-switch">
              ¿Ya tienes cuenta?

              <Link to="/login">
                Iniciar sesión
              </Link>
            </p>

          </main>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Registro;