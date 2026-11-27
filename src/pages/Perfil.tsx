import {
  IonContent,
  IonIcon,
  IonPage,
} from "@ionic/react";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  documentTextOutline,
  locationOutline,
  timeOutline,
  logOutOutline,
  bookmarkOutline,
  settingsOutline,
  checkmarkCircleOutline,
  bulbOutline,
  accessibilityOutline,
  snowOutline,
} from "ionicons/icons";

import "./Perfil.css";

const myReports = [
  {
    id: 1,
    title: "Iluminación defectuosa",
    location: "Zona deportiva",
    time: "Hace 1 hora",
    status: "Reportado",
    statusClass: "reported",
    icon: bulbOutline,
  },
  {
    id: 2,
    title: "Rampa de acceso bloqueada",
    location: "Entrada principal",
    time: "Hace 3 horas",
    status: "En revisión",
    statusClass: "reviewing",
    icon: accessibilityOutline,
  },
  {
    id: 3,
    title: "Aire acondicionado ruidoso",
    location: "Laboratorios",
    time: "Hace 2 días",
    status: "Resuelto",
    statusClass: "resolved",
    icon: snowOutline,
  },
];

const Perfil: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const initials =
    user?.displayName
      ?.split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() ?? "UA";

  const handleLogout = async () => {
    try {
      await logout();

      navigate("/login", {
        replace: true,
      });
    } catch (error) {
      console.error(
        "Error cerrando sesión:",
        error
      );
    }
  };

  return (
    <IonPage>
      <IonContent
        fullscreen
        className="profile-page"
      >
        <div className="profile-container">

          <section className="profile-hero">

            <div className="profile-decoration" />

            <div className="profile-user">

              <div className="profile-avatar">
                {initials}
              </div>

              <div>
                <h1>
                  {user?.displayName ??
                    "Usuario UAO"}
                </h1>

                <p>
                  {user?.email ?? ""}
                </p>

                <span className="profile-program">
                  Ingeniería Multimedia
                </span>
              </div>

            </div>

          </section>

          <section className="profile-stats">

            <div className="profile-stat">
              <strong>4</strong>
              <span>
                Reportes creados
              </span>
            </div>

            <div className="profile-stat">
              <strong>7</strong>
              <span>
                Problemas confirmados
              </span>
            </div>

            <div className="profile-stat">
              <strong>2</strong>
              <span>
                Reportes resueltos
              </span>
            </div>

          </section>

          <section className="profile-section">

            <div className="profile-section-title">
              <IonIcon
                icon={documentTextOutline}
              />

              <h2>Mis reportes</h2>
            </div>

            <div className="profile-reports">

              {myReports.map((report) => (
                <article
                  key={report.id}
                  className="profile-report-card"
                >

                  <div className="profile-report-icon">
                    <IonIcon
                      icon={report.icon}
                    />
                  </div>

                  <div className="profile-report-content">

                    <div className="profile-report-top">

                      <strong>
                        {report.title}
                      </strong>

                      <span
                        className={`profile-status ${report.statusClass}`}
                      >
                        <i />
                        {report.status}
                      </span>

                    </div>

                    <div className="profile-report-meta">

                      <span>
                        <IonIcon
                          icon={locationOutline}
                        />
                        {report.location}
                      </span>

                      <span>
                        <IonIcon
                          icon={timeOutline}
                        />
                        {report.time}
                      </span>

                    </div>

                  </div>

                </article>
              ))}

            </div>

          </section>

          <section className="profile-menu">

            <button type="button">

              <span>
                <IonIcon
                  icon={bookmarkOutline}
                />
              </span>

              <div>
                <strong>
                  Reportes guardados
                </strong>

                <small>
                  Consulta los problemas
                  que guardaste
                </small>
              </div>

              <b>›</b>

            </button>

            <button type="button">

              <span>
                <IonIcon
                  icon={settingsOutline}
                />
              </span>

              <div>
                <strong>
                  Preferencias
                </strong>

                <small>
                  Configura UAO Connect
                </small>
              </div>

              <b>›</b>

            </button>

            <button
              type="button"
              className="logout-button"
              onClick={handleLogout}
            >

              <span>
                <IonIcon
                  icon={logOutOutline}
                />
              </span>

              <div>
                <strong>
                  Cerrar sesión
                </strong>

                <small>
                  Salir de tu cuenta
                </small>
              </div>

              <b>›</b>

            </button>

          </section>

          <div className="profile-footer-message">

            <IonIcon
              icon={checkmarkCircleOutline}
            />

            <p>
              Gracias por ayudar a mejorar
              nuestro campus.
            </p>

          </div>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Perfil;