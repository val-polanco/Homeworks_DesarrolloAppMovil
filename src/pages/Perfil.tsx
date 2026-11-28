import {
  IonContent,
  IonIcon,
  IonPage,
} from "@ionic/react";

import {
  useEffect,
  useState,
} from "react";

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
  waterOutline,
  swapVerticalOutline,
  fastFoodOutline,
  businessOutline,
  cubeOutline,
  constructOutline,
} from "ionicons/icons";

import {
  subscribeToReports,
  type Report,
} from "../services/reports";

import "./Perfil.css";

const getCategoryIcon = (
  category: string
) => {
  switch (category) {
    case "bebedero":
      return waterOutline;

    case "ascensor":
      return swapVerticalOutline;

    case "maquina":
      return fastFoodOutline;

    case "bano":
      return businessOutline;

    case "iluminacion":
      return bulbOutline;

    case "aire":
      return snowOutline;

    case "accesibilidad":
      return accessibilityOutline;

    case "mobiliario":
      return cubeOutline;

    default:
      return constructOutline;
  }
};

const getCategoryName = (
  category: string
) => {
  switch (category) {
    case "bebedero":
      return "Bebedero";

    case "ascensor":
      return "Ascensor";

    case "maquina":
      return "Máquina expendedora";

    case "bano":
      return "Baño";

    case "iluminacion":
      return "Iluminación";

    case "aire":
      return "Aire acondicionado";

    case "accesibilidad":
      return "Accesibilidad";

    case "mobiliario":
      return "Mobiliario";

    default:
      return "Otro problema";
  }
};

const getStatusInfo = (
  status: string
) => {
  switch (status) {
    case "resolved":
      return {
        label: "Resuelto",
        className: "resolved",
      };

    case "reviewing":
      return {
        label: "En revisión",
        className: "reviewing",
      };

    default:
      return {
        label: "Reportado",
        className: "reported",
      };
  }
};

const getTimeAgo = (
  report: Report
) => {
  if (!report.createdAt) {
    return "Hace un momento";
  }

  const date = report.createdAt.toDate();

  const difference =
    Date.now() - date.getTime();

  const minutes = Math.floor(
    difference / 60000
  );

  if (minutes < 1) {
    return "Hace un momento";
  }

  if (minutes < 60) {
    return `Hace ${minutes} min`;
  }

  const hours = Math.floor(
    minutes / 60
  );

  if (hours < 24) {
    return `Hace ${hours} ${
      hours === 1
        ? "hora"
        : "horas"
    }`;
  }

  const days = Math.floor(
    hours / 24
  );

  return `Hace ${days} ${
    days === 1
      ? "día"
      : "días"
  }`;
};

const Perfil: React.FC = () => {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const [reports, setReports] =
    useState<Report[]>([]);

  useEffect(() => {
    const unsubscribe =
      subscribeToReports(
        (firebaseReports) => {
          setReports(firebaseReports);
        }
      );

    return unsubscribe;
  }, []);

  const myReports = reports.filter(
    (report) =>
      report.userId === user?.uid
  );

  const resolvedReports =
    myReports.filter(
      (report) =>
        report.status === "resolved"
    );

  const confirmationsReceived =
    myReports.reduce(
      (total, report) =>
        total +
        (report.confirmations ?? 0),
      0
    );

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

              <strong>
                {myReports.length}
              </strong>

              <span>
                Reportes creados
              </span>

            </div>

            <div className="profile-stat">

              <strong>
                {confirmationsReceived}
              </strong>

              <span>
                Problemas confirmados
              </span>

            </div>

            <div className="profile-stat">

              <strong>
                {resolvedReports.length}
              </strong>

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

              <h2>
                Mis reportes
              </h2>

            </div>

            <div className="profile-reports">

              {myReports.length === 0 && (
                <p>
                  Todavía no has creado
                  ningún reporte.
                </p>
              )}

              {myReports.map((report) => {
                const status =
                  getStatusInfo(
                    report.status
                  );

                return (
                  <article
                    key={report.id}
                    className="profile-report-card"
                  >

                    <div className="profile-report-icon">

                      <IonIcon
                        icon={getCategoryIcon(
                          report.category
                        )}
                      />

                    </div>

                    <div className="profile-report-content">

                      <div className="profile-report-top">

                        <strong>
                          {getCategoryName(
                            report.category
                          )}
                        </strong>

                        <span
                          className={`profile-status ${status.className}`}
                        >
                          <i />

                          {status.label}
                        </span>

                      </div>

                      <p>
                        {report.description}
                      </p>

                      <div className="profile-report-meta">

                        <span>

                          <IonIcon
                            icon={
                              locationOutline
                            }
                          />

                          {
                            report.locationName
                          }

                        </span>

                        <span>

                          <IonIcon
                            icon={
                              timeOutline
                            }
                          />

                          {getTimeAgo(
                            report
                          )}

                        </span>

                      </div>

                    </div>

                  </article>
                );
              })}

            </div>

          </section>

          <section className="profile-menu">

            <button
              type="button"
              onClick={() =>
                navigate("/guardados")
              }
            >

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

            <button
              type="button"
              onClick={() =>
                navigate("/preferencias")
              }
            >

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
              icon={
                checkmarkCircleOutline
              }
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