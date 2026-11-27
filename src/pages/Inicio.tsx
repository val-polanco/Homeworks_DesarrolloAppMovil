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
} from "ionicons/icons";

import { useNavigate } from "react-router-dom";

import "./Inicio.css";

const reports = [
  {
    id: 1,
    title: "Bebedero dañado",
    location: "Zona Biblioteca",
    time: "Hace 18 min",
    status: "Reportado",
    icon: waterOutline,
    className: "reported",
  },
  {
    id: 2,
    title: "Ascensor fuera de servicio",
    location: "Bloque A4",
    time: "Hace 25 min",
    status: "Reportado",
    icon: swapVerticalOutline,
    className: "reported",
  },
  {
    id: 3,
    title: "Máquina expendedora",
    location: "Bloque A3",
    time: "Hace 1 hora",
    status: "En revisión",
    icon: fastFoodOutline,
    className: "reviewing",
  },
];

const Inicio: React.FC = () => {
  const navigate = useNavigate();

  return (
    <IonPage>
      <IonContent fullscreen className="inicio-content">
        <div className="inicio-container">

          <div className="inicio-header">
            <div>
              <h1>Hola, Valeria 👋</h1>
              <p>¿Qué está pasando en la UAO?</p>
            </div>

            <button className="notification-button">
              <IonIcon icon={notificationsOutline} />
              <span />
            </button>
          </div>

          <section className="summary-card">
            <div className="summary-circle" />

            <p>Campus en tiempo real</p>

            <div className="summary-number">
              <strong>12</strong>
              <span>reportes activos</span>
            </div>

            <button
              className="map-button"
              onClick={() => navigate("/mapa")}
            >
              <IonIcon icon={mapOutline} />
              Ver mapa del campus
            </button>
          </section>

          <section className="stats-grid">
            <div className="stat-card">
              <IonIcon icon={constructOutline} />
              <strong>6</strong>
              <span>Infraestructura</span>
            </div>

            <div className="stat-card">
              <IonIcon icon={flashOutline} />
              <strong>6</strong>
              <span>Servicios</span>
            </div>

            <div className="stat-card">
              <IonIcon icon={checkmarkCircleOutline} />
              <strong>3</strong>
              <span>Resueltos</span>
            </div>
          </section>

          <section className="recent-section">
            <div className="section-title">
              <h2>Reportes recientes</h2>
              <button>Ver todos ›</button>
            </div>

            <div className="reports-list">
              {reports.map((report) => (
                <article
                  key={report.id}
                  className="report-card"
                >
                  <div className={`report-icon ${report.className}`}>
                    <IonIcon icon={report.icon} />
                  </div>

                  <div className="report-info">
                    <div className="report-top">
                      <strong>{report.title}</strong>

                      <span className={`status ${report.className}`}>
                        <i />
                        {report.status}
                      </span>
                    </div>

                    <div className="report-meta">
                      <span>
                        <IonIcon icon={locationOutline} />
                        {report.location}
                      </span>

                      <span>
                        <IonIcon icon={timeOutline} />
                        {report.time}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Inicio;