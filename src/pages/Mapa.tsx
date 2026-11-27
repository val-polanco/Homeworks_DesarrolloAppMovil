import {
  IonContent,
  IonIcon,
  IonPage,
} from "@ionic/react";

import {
  locateOutline,
  closeOutline,
  checkmarkCircleOutline,
  warningOutline,
} from "ionicons/icons";

import { useState } from "react";

import campusMap from "../assets/campus-map.png";

import "./Mapa.css";

type ReportStatus = "reported" | "reviewing" | "resolved";

interface MapReport {
  id: number;
  title: string;
  location: string;
  description: string;
  status: ReportStatus;
  x: number;
  y: number;
  confirmations: number;
}

const reports: MapReport[] = [
  {
    id: 1,
    title: "Ascensor fuera de servicio",
    location: "Bloque A4",
    description: "El ascensor no responde y las puertas no abren.",
    status: "reported",
    x: 80,
    y: 20,
    confirmations: 4,
  },
  {
    id: 2,
    title: "Bebedero dañado",
    location: "Bloque A3",
    description: "El bebedero no está suministrando agua.",
    status: "reviewing",
    x: 71,
    y: 40,
    confirmations: 3,
  },
  {
    id: 3,
    title: "Máquina expendedora averiada",
    location: "Bloque A2",
    description: "Recibe el dinero pero no entrega el producto.",
    status: "reported",
    x: 61,
    y: 61,
    confirmations: 6,
  },
  {
    id: 4,
    title: "Iluminación reparada",
    location: "Bloque A1",
    description: "La iluminación del pasillo fue reparada.",
    status: "resolved",
    x: 49,
    y: 80,
    confirmations: 2,
  },
  {
    id: 5,
    title: "Mobiliario deteriorado",
    location: "Ágora",
    description: "Hay varias sillas con daños visibles.",
    status: "reported",
    x: 44,
    y: 57,
    confirmations: 5,
  },
];

const statusText: Record<ReportStatus, string> = {
  reported: "Reportado",
  reviewing: "En revisión",
  resolved: "Resuelto",
};

const Mapa: React.FC = () => {
  const [selectedReport, setSelectedReport] =
    useState<MapReport | null>(null);

  return (
    <IonPage>
      <IonContent fullscreen className="map-page">
        <div className="map-wrapper">

          <div className="map-header">
            <h1>Mapa UAO</h1>

            <div className="map-legend">
              <span>
                <i className="legend-dot reported" />
                Reportado
              </span>

              <span>
                <i className="legend-dot reviewing" />
                En revisión
              </span>

              <span>
                <i className="legend-dot resolved" />
                Resuelto
              </span>
            </div>
          </div>

          <button className="location-button">
            <IonIcon icon={locateOutline} />
            Mi ubicación
          </button>

        <div className="campus-map-container">
            <div className="campus-map-stage">
                <img
                    src={campusMap}
                    alt="Plano del campus UAO"
                    className="campus-map-image"
            />

            {reports.map((report) => (
                <button
                    key={report.id}
                    type="button"
                    className={`map-marker ${report.status}`}
                    style={{
                        left: `${report.x}%`,
                        top: `${report.y}%`,
                    }}
                onClick={() => setSelectedReport(report)}
                aria-label={`${report.title} - ${report.location}`}
                >
                <IonIcon
                icon={
                report.status === "resolved"
              ? checkmarkCircleOutline
              : warningOutline
                    }
            />
            </button>
            ))}

            <div
            className="user-marker"
            style={{
            left: "51%",
            top: "70%",
            }}
            >
            <span />
            </div>
            </div>
        </div>

          {selectedReport && (
            <div className="report-sheet">
              <button
                className="close-sheet"
                onClick={() => setSelectedReport(null)}
                aria-label="Cerrar detalle"
              >
                <IonIcon icon={closeOutline} />
              </button>

              <div className="sheet-header">
                <span
                  className={`sheet-status ${selectedReport.status}`}
                >
                  {statusText[selectedReport.status]}
                </span>

                <h2>{selectedReport.title}</h2>

                <p className="sheet-location">
                  {selectedReport.location}
                </p>
              </div>

              <p className="sheet-description">
                {selectedReport.description}
              </p>

              <p className="sheet-confirmations">
                {selectedReport.confirmations} personas confirmaron este problema
              </p>

              <div className="sheet-actions">
                <button className="confirm-button">
                  Confirmar problema
                </button>

                <button className="details-button">
                  Ver detalles
                </button>
              </div>
            </div>
          )}

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Mapa;