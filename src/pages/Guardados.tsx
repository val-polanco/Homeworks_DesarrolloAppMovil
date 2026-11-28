import {
  IonContent,
  IonIcon,
  IonPage,
  useIonViewWillEnter,
} from "@ionic/react";

import {
  arrowBackOutline,
  bookmark,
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


const categoryName = (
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


const Guardados:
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


  useEffect(() => {
    return subscribeToReports(
      setReports
    );
  }, []);


  const reload =
    async () => {

      if (!user) {
        return;
      }

      setSavedIds(
        await getSavedReportIds(
          user.uid
        )
      );

      setPreferences(
        await getUAOPreferences(
          user.uid
        )
      );
    };


  useIonViewWillEnter(() => {
    reload();
  });


  const removeFavorite =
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
    };


  let savedReports =
    reports.filter(
      (report) =>
        savedIds.includes(
          report.id
        )
    );


  if (
    !preferences.showResolved
  ) {
    savedReports =
      savedReports.filter(
        (report) =>
          report.status !==
          "resolved"
      );
  }


  if (
    !preferences.newestFirst
  ) {
    savedReports =
      [...savedReports]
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
                  "/perfil"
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
                Reportes guardados
              </h1>

              <p>
                Tus problemas guardados
                para consultarlos después.
              </p>

            </div>

          </header>


          {savedReports.length ===
            0 ? (

            <div className="saved-empty">

              <div className="saved-empty-icon">

                <IonIcon
                  icon={bookmark}
                />

              </div>

              <h2>
                No tienes reportes
                guardados
              </h2>

              <p>
                Entra en “Ver todos” y
                toca el marcador para
                guardar un reporte.
              </p>

              <button
                onClick={() =>
                  navigate(
                    "/reportes"
                  )
                }
              >
                Explorar reportes
              </button>

            </div>

          ) : (

            <section className="extra-list">

              {savedReports.map(
                (report) => (

                  <article
                    key={
                      report.id
                    }
                    className="extra-report-card"
                  >

                    <div className="extra-report-top">

                      <div>

                        <span className="extra-category">
                          {
                            categoryName(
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
                        className="favorite-button saved"
                        onClick={() =>
                          removeFavorite(
                            report.id
                          )
                        }
                        aria-label="Quitar de guardados"
                      >
                        <IonIcon
                          icon={bookmark}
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

                        Guardado

                      </span>

                    </div>

                  </article>

                )
              )}

            </section>
          )}

        </div>

      </IonContent>

    </IonPage>
  );
};


export default Guardados;
