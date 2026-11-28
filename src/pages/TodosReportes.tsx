import {
  IonContent,
  IonIcon,
  IonPage,
  IonToast,
  useIonViewWillEnter,
} from "@ionic/react";

import {
  arrowBackOutline,
  bookmark,
  bookmarkOutline,
  locationOutline,
  timeOutline,
} from "ionicons/icons";

import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  useAuth,
} from "../context/AuthContext";

import {
  subscribeToReports,
  type Report,
} from "../services/reports";

import {
  getSavedReportIds,
  getUAOPreferences,
  toggleSavedReport,
  type UAOConnectPreferences,
} from "../services/userPreferences";

import "./ExtraPages.css";


const getCategoryName = (
  category: string
) => {
  const names:
    Record<string, string> = {
      bebedero: "Bebedero",
      ascensor: "Ascensor",
      maquina:
        "Máquina expendedora",
      bano: "Baño",
      iluminacion: "Iluminación",
      aire:
        "Aire acondicionado",
      accesibilidad:
        "Accesibilidad",
      mobiliario: "Mobiliario",
  };

  return names[category] ??
    "Otro problema";
};


const getStatus = (
  status: string
) => {
  if (status === "resolved") {
    return "Resuelto";
  }

  if (status === "reviewing") {
    return "En revisión";
  }

  return "Reportado";
};


const getTimeAgo = (
  report: Report
) => {
  if (!report.createdAt) {
    return "Hace un momento";
  }

  const date =
    report.createdAt.toDate();

  const minutes = Math.floor(
    (Date.now() -
      date.getTime()) /
      60000
  );

  if (minutes < 1) {
    return "Hace un momento";
  }

  if (minutes < 60) {
    return `Hace ${minutes} min`;
  }

  const hours =
    Math.floor(minutes / 60);

  if (hours < 24) {
    return `Hace ${hours} ${
      hours === 1
        ? "hora"
        : "horas"
    }`;
  }

  const days =
    Math.floor(hours / 24);

  return `Hace ${days} ${
    days === 1
      ? "día"
      : "días"
  }`;
};


const TodosReportes:
React.FC = () => {

  const navigate =
    useNavigate();

  const { user } =
    useAuth();

  const [
    reports,
    setReports,
  ] =
    useState<Report[]>([]);

  const [
    savedIds,
    setSavedIds,
  ] =
    useState<string[]>([]);

  const [
    preferences,
    setPreferences,
  ] =
    useState<UAOConnectPreferences>({
      showResolved: true,
      newestFirst: true,
    });

  const [
    toastMessage,
    setToastMessage,
  ] =
    useState("");

  const [
    showToast,
    setShowToast,
  ] =
    useState(false);


  useEffect(() => {
    return subscribeToReports(
      setReports
    );
  }, []);


  const loadLocalData =
    async () => {

      if (!user) {
        return;
      }

      const [
        saved,
        prefs,
      ] =
        await Promise.all([
          getSavedReportIds(
            user.uid
          ),

          getUAOPreferences(
            user.uid
          ),
        ]);

      setSavedIds(saved);
      setPreferences(prefs);
    };


  useIonViewWillEnter(() => {
    loadLocalData();
  });


  const handleFavorite =
    async (
      reportId: string
    ) => {

      if (!user) {
        return;
      }

      const result =
        await toggleSavedReport(
          user.uid,
          reportId
        );

      setSavedIds(
        result.ids
      );

      setToastMessage(
        result.saved
          ? "Reporte guardado"
          : "Reporte eliminado de guardados"
      );

      setShowToast(true);
    };


  let visibleReports =
    preferences.showResolved
      ? [...reports]
      : reports.filter(
          (report) =>
            report.status !==
            "resolved"
        );


  if (!preferences.newestFirst) {
    visibleReports =
      [...visibleReports]
        .reverse();
  }


  return (
    <IonPage>

      <IonContent
        fullscreen
        className="extra-page"
      >

        <div className="extra-container">

          <header className="extra-header">

            <button
              className="extra-back"
              onClick={() =>
                navigate(
                  "/inicio"
                )
              }
            >
              <IonIcon
                icon={
                  arrowBackOutline
                }
              />
            </button>

            <div>
              <span>
                UAO CONNECT
              </span>

              <h1>
                Todos los reportes
              </h1>

              <p>
                Consulta los problemas
                reportados por la
                comunidad.
              </p>
            </div>

          </header>


          <div className="extra-count">

            <strong>
              {
                visibleReports
                  .length
              }
            </strong>

            <span>
              reportes visibles
            </span>

          </div>


          <section className="extra-list">

            {visibleReports.length ===
              0 && (

              <div className="empty-card">
                No hay reportes
                disponibles.
              </div>
            )}


            {visibleReports.map(
              (report) => {

                const saved =
                  savedIds.includes(
                    report.id
                  );

                return (
                  <article
                    className="extra-report-card"
                    key={
                      report.id
                    }
                  >

                    <div className="extra-report-top">

                      <div>
                        <span className="extra-category">
                          {
                            getCategoryName(
                              report.category
                            )
                          }
                        </span>

                        <h2>
                          {
                            report.description
                          }
                        </h2>
                      </div>


                      <button
                        className={
                          saved
                            ? "favorite-button saved"
                            : "favorite-button"
                        }
                        onClick={() =>
                          handleFavorite(
                            report.id
                          )
                        }
                        aria-label={
                          saved
                            ? "Quitar de guardados"
                            : "Guardar reporte"
                        }
                      >
                        <IonIcon
                          icon={
                            saved
                              ? bookmark
                              : bookmarkOutline
                          }
                        />
                      </button>

                    </div>


                    <div className="extra-meta">

                      <span>
                        <IonIcon
                          icon={
                            locationOutline
                          }
                        />

                        {
                          report.locationName ||
                          "Ubicación GPS"
                        }
                      </span>


                      <span>
                        <IonIcon
                          icon={
                            timeOutline
                          }
                        />

                        {
                          getTimeAgo(
                            report
                          )
                        }
                      </span>

                    </div>


                    <div className="extra-footer">

                      <span
                        className={`extra-status ${report.status}`}
                      >
                        {
                          getStatus(
                            report.status
                          )
                        }
                      </span>

                      <small>
                        {
                          report.confirmations ??
                          0
                        }
                        {" "}
                        confirmaciones
                      </small>

                    </div>

                  </article>
                );
              }
            )}

          </section>

        </div>


        <IonToast
          isOpen={
            showToast
          }
          message={
            toastMessage
          }
          duration={1800}
          position="top"
          onDidDismiss={() =>
            setShowToast(false)
          }
        />

      </IonContent>

    </IonPage>
  );
};


export default TodosReportes;
