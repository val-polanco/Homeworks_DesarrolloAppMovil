import {
  IonContent,
  IonIcon,
  IonPage,
} from "@ionic/react";

import {
  notificationsOutline,
  mapOutline,
  constructOutline,
  flashOutline,
  checkmarkCircleOutline,
  locationOutline,
  timeOutline,
  waterOutline,
  swapVerticalOutline,
  fastFoodOutline,
  bulbOutline,
  accessibilityOutline,
  snowOutline,
  cubeOutline,
  businessOutline,
} from "ionicons/icons";

import {
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import {
  subscribeToReports,
  type Report,
} from "../services/reports";

import "./Inicio.css";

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

    case "iluminacion":
      return bulbOutline;

    case "accesibilidad":
      return accessibilityOutline;

    case "aire":
      return snowOutline;

    case "mobiliario":
      return cubeOutline;

    case "bano":
      return businessOutline;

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
      return "Otro";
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

  const date =
    report.createdAt.toDate();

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
      hours === 1 ? "hora" : "horas"
    }`;
  }

  const days = Math.floor(
    hours / 24
  );

  return `Hace ${days} ${
    days === 1 ? "día" : "días"
  }`;
};

const Inicio: React.FC = () => {
  const navigate = useNavigate();

  const { user } = useAuth();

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

  const activeReports =
    reports.filter(
      (report) =>
        report.status !== "resolved"
    );

  const resolvedReports =
    reports.filter(
      (report) =>
        report.status === "resolved"
    );

  const infrastructureCategories = [
    "ascensor",
    "bano",
    "accesibilidad",
    "mobiliario",
    "iluminacion",
  ];

  const infrastructureReports =
    reports.filter((report) =>
      infrastructureCategories.includes(
        report.category
      )
    );

  const serviceReports =
    reports.length -
    infrastructureReports.length;

  const firstName =
    user?.displayName
      ?.split(" ")[0] ??
    "Usuario";

  return (
    <IonPage>
      <IonContent
        fullscreen
        className="inicio-content"
      >
        <div className="inicio-container">

          <div className="inicio-header">

            <div>
              <h1>
                Hola, {firstName} 👋
              </h1>

              <p>
                ¿Qué está pasando en la UAO?
              </p>
            </div>

            <button className="notification-button">
              <IonIcon
                icon={notificationsOutline}
              />
              <span />
            </button>

          </div>

          <section className="summary-card">

            <div className="summary-circle" />

            <p>
              Campus en tiempo real
            </p>

            <div className="summary-number">

              <strong>
                {activeReports.length}
              </strong>

              <span>
                reportes activos
              </span>

            </div>

            <button
              className="map-button"
              onClick={() =>
                navigate("/mapa")
              }
            >
              <IonIcon
                icon={mapOutline}
              />

              Ver mapa del campus
            </button>

          </section>

          <section className="stats-grid">

            <div className="stat-card">

              <IonIcon
                icon={constructOutline}
              />

              <strong>
                {
                  infrastructureReports.length
                }
              </strong>

              <span>
                Infraestructura
              </span>

            </div>

            <div className="stat-card">

              <IonIcon
                icon={flashOutline}
              />

              <strong>
                {serviceReports}
              </strong>

              <span>
                Servicios
              </span>

            </div>

            <div className="stat-card">

              <IonIcon
                icon={checkmarkCircleOutline}
              />

              <strong>
                {resolvedReports.length}
              </strong>

              <span>
                Resueltos
              </span>

            </div>

          </section>

          <section className="recent-section">

            <div className="section-title">

              <h2>
                Reportes recientes
              </h2>

              <button
                type="button"
                onClick={() =>
                  navigate("/reportes")
                }
              >
                Ver todos ›
              </button>

            </div>

            <div className="reports-list">

              {reports.length === 0 && (
                <p>
                  Aún no hay reportes.
                </p>
              )}

              {reports
                .slice(0, 5)
                .map((report) => {
                  const status =
                    getStatusInfo(
                      report.status
                    );

                  return (
                    <article
                      key={report.id}
                      className="report-card"
                    >

                      <div
                        className={`report-icon ${status.className}`}
                      >
                        <IonIcon
                          icon={getCategoryIcon(
                            report.category
                          )}
                        />
                      </div>

                      <div className="report-info">

                        <div className="report-top">

                          <strong>
                            {getCategoryName(
                              report.category
                            )}
                          </strong>

                          <span
                            className={`status ${status.className}`}
                          >
                            <i />

                            {status.label}
                          </span>

                        </div>

                        <p>
                          {report.description}
                        </p>

                        <div className="report-meta">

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

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Inicio;