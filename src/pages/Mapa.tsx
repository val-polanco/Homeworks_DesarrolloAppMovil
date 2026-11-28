import {
  IonContent,
  IonIcon,
  IonPage,
  IonToast,
} from "@ionic/react";

import {
  locateOutline,
  closeOutline,
  checkmarkCircleOutline,
  warningOutline,
} from "ionicons/icons";

import {
  useEffect,
  useState,
} from "react";

import campusMap from "../assets/campus-map.png";

import { useAuth } from "../context/AuthContext";

import {
  confirmReport,
  resolveReport,
  subscribeToReports,
  type Report,
} from "../services/reports";

import "./Mapa.css";


type ReportStatus =
  | "reported"
  | "reviewing"
  | "resolved";


const statusText: Record<
  ReportStatus,
  string
> = {
  reported: "Reportado",
  reviewing: "En revisión",
  resolved: "Resuelto",
};


const getSafeStatus = (
  status: string
): ReportStatus => {
  if (
    status === "reviewing" ||
    status === "resolved"
  ) {
    return status;
  }

  return "reported";
};


const getCategoryName = (
  category: string
) => {
  switch (category) {
    case "ascensor":
      return "Ascensor";

    case "bebedero":
      return "Bebedero";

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


/*
  Si varios reportes tienen exactamente
  la misma posición, se desplazan ligeramente
  para que no queden uno encima del otro.
*/
const markerOffsets = [
  [0, 0],
  [3, 0],
  [-3, 0],
  [0, 3],
  [0, -3],
  [2.5, 2.5],
  [-2.5, 2.5],
  [2.5, -2.5],
  [-2.5, -2.5],
];


const Mapa: React.FC = () => {
  const { user } = useAuth();


  // REPORTES
  const [reports, setReports] =
    useState<Report[]>([]);


  // REPORTE SELECCIONADO
  const [
    selectedReportId,
    setSelectedReportId,
  ] = useState<string | null>(null);


  // MENSAJES
  const [showToast, setShowToast] =
    useState(false);

  const [toastMessage, setToastMessage] =
    useState("");

  const [toastColor, setToastColor] =
    useState<"success" | "danger">(
      "success"
    );


  // ACCIONES
  const [confirming, setConfirming] =
    useState(false);

  const [resolving, setResolving] =
    useState(false);


  /*
    Escuchar reportes de Firestore
    en tiempo real.
  */
  useEffect(() => {
    const unsubscribe =
      subscribeToReports(
        (firebaseReports) => {
          setReports(firebaseReports);
        }
      );

    return unsubscribe;
  }, []);


  /*
    Buscar el reporte actualmente
    seleccionado.
  */
  const selectedReport =
    reports.find(
      (report) =>
        report.id === selectedReportId
    ) ?? null;


  /*
    Saber si el usuario actual
    ya confirmó este reporte.
  */
  const alreadyConfirmed =
    !!user &&
    !!selectedReport?.confirmedBy?.includes(
      user.uid
    );


  /*
    CONFIRMAR PROBLEMA
  */
  const handleConfirm = async () => {
    if (
      !user ||
      !selectedReport ||
      alreadyConfirmed
    ) {
      return;
    }

    try {
      setConfirming(true);

      await confirmReport(
        selectedReport.id,
        user.uid
      );

      setToastMessage(
        "Problema confirmado correctamente"
      );

      setToastColor("success");
      setShowToast(true);

    } catch (error) {
      console.error(
        "Error confirmando reporte:",
        error
      );

      setToastMessage(
        error instanceof Error
          ? error.message
          : "No se pudo confirmar el reporte"
      );

      setToastColor("danger");
      setShowToast(true);

    } finally {
      setConfirming(false);
    }
  };


  /*
    MARCAR COMO RESUELTO
  */
  const handleResolve = async () => {
    if (
      !selectedReport ||
      !user ||
      selectedReport.userId !== user.uid
    ) {
      return;
    }

    try {
      setResolving(true);

      await resolveReport(
        selectedReport.id
      );

      setToastMessage(
        "Reporte marcado como resuelto"
      );

      setToastColor("success");
      setShowToast(true);

    } catch (error) {
      console.error(
        "Error resolviendo reporte:",
        error
      );

      setToastMessage(
        "No se pudo actualizar el reporte"
      );

      setToastColor("danger");
      setShowToast(true);

    } finally {
      setResolving(false);
    }
  };


  return (
    <IonPage>

      <IonContent
        fullscreen
        className="map-page"
      >

        <div className="map-wrapper">


          {/* ENCABEZADO */}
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


          {/* BOTÓN UBICACIÓN */}
          <button
            type="button"
            className="location-button"
          >
            <IonIcon
              icon={locateOutline}
            />

            Mi ubicación
          </button>


          {/* MAPA */}
          <div className="campus-map-container">

            <div className="campus-map-stage">

              <img
                src={campusMap}
                alt="Plano del campus UAO"
                className="campus-map-image"
              />


              {/* MARCADORES DE REPORTES */}
              {reports.map(
                (report, index) => {

                  const status =
                    getSafeStatus(
                      report.status
                    );


                  /*
                    Contamos cuántos reportes
                    anteriores tienen exactamente
                    la misma posición.
                  */
                  const samePositionBefore =
                    reports
                      .slice(0, index)
                      .filter(
                        (otherReport) =>
                          otherReport.mapX ===
                            report.mapX &&
                          otherReport.mapY ===
                            report.mapY
                      ).length;


                  const offset =
                    markerOffsets[
                      samePositionBefore %
                        markerOffsets.length
                    ];


                  const markerX =
                    (report.mapX ?? 50) +
                    offset[0];

                  const markerY =
                    (report.mapY ?? 50) +
                    offset[1];


                  return (
                    <button
                      key={report.id}
                      type="button"
                      className={`map-marker ${status}`}
                      style={{
                        left: `${markerX}%`,
                        top: `${markerY}%`,
                      }}
                      onClick={() =>
                        setSelectedReportId(
                          report.id
                        )
                      }
                      aria-label={`${getCategoryName(
                        report.category
                      )} - ${
                        report.locationName
                      }`}
                    >

                      <IonIcon
                        icon={
                          status ===
                          "resolved"
                            ? checkmarkCircleOutline
                            : warningOutline
                        }
                      />

                    </button>
                  );
                }
              )}


              {/* UBICACIÓN DEL USUARIO */}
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


          {/* DETALLE DEL REPORTE */}
          {selectedReport && (
            <div className="report-sheet">

              <button
                type="button"
                className="close-sheet"
                onClick={() =>
                  setSelectedReportId(null)
                }
                aria-label="Cerrar detalle"
              >
                <IonIcon
                  icon={closeOutline}
                />
              </button>


              <div className="sheet-header">

                <span
                  className={`sheet-status ${getSafeStatus(
                    selectedReport.status
                  )}`}
                >
                  {
                    statusText[
                      getSafeStatus(
                        selectedReport.status
                      )
                    ]
                  }
                </span>


                <h2>
                  {getCategoryName(
                    selectedReport.category
                  )}
                </h2>


                <p className="sheet-location">
                  {
                    selectedReport.locationName
                  }
                </p>

              </div>


              <p className="sheet-description">
                {
                  selectedReport.description
                }
              </p>


              <p className="sheet-confirmations">
                {
                  selectedReport.confirmations ??
                  0
                }{" "}
                personas confirmaron este
                problema
              </p>


              <div className="sheet-actions">


                {/* CONFIRMAR */}
                <button
                  type="button"
                  className="confirm-button"
                  onClick={handleConfirm}
                  disabled={
                    confirming ||
                    alreadyConfirmed
                  }
                >
                  {alreadyConfirmed
                    ? "Ya confirmaste"
                    : confirming
                      ? "Confirmando..."
                      : "Confirmar problema"}
                </button>


                {/* RESOLVER */}
                {user?.uid ===
                  selectedReport.userId &&
                  selectedReport.status !==
                    "resolved" && (
                    <button
                      type="button"
                      className="details-button"
                      onClick={
                        handleResolve
                      }
                      disabled={
                        resolving
                      }
                    >
                      {resolving
                        ? "Actualizando..."
                        : "Marcar como resuelto"}
                    </button>
                  )}

              </div>

            </div>
          )}

        </div>


        {/* TOAST */}
        <IonToast
          isOpen={showToast}
          message={toastMessage}
          duration={2000}
          position="top"
          color={toastColor}
          onDidDismiss={() =>
            setShowToast(false)
          }
        />

      </IonContent>

    </IonPage>
  );
};


export default Mapa;