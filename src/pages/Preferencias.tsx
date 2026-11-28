import {
  IonContent,
  IonIcon,
  IonPage,
  IonToggle,
  IonToast,
  useIonViewWillEnter,
} from "@ionic/react";

import {
  arrowBackOutline,
  checkmarkCircleOutline,
  swapVerticalOutline,
} from "ionicons/icons";

import {
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  useAuth,
} from "../context/AuthContext";

import {
  getUAOPreferences,
  saveUAOPreferences,
  type UAOConnectPreferences,
} from "../services/userPreferences";

import "./ExtraPages.css";


const Preferencias:
React.FC = () => {

  const navigate =
    useNavigate();

  const { user } =
    useAuth();

  const [
    preferences,
    setPreferences,
  ] =
    useState<UAOConnectPreferences>({
      showResolved: true,
      newestFirst: true,
    });

  const [
    showToast,
    setShowToast,
  ] =
    useState(false);


  const loadPreferences =
    async () => {

      if (!user) {
        return;
      }

      setPreferences(
        await getUAOPreferences(
          user.uid
        )
      );
    };


  useIonViewWillEnter(() => {
    loadPreferences();
  });


  const updatePreference =
    async (
      changes:
        Partial<UAOConnectPreferences>
    ) => {

      if (!user) {
        return;
      }

      const updated = {
        ...preferences,
        ...changes,
      };

      setPreferences(updated);

      await saveUAOPreferences(
        user.uid,
        updated
      );

      setShowToast(true);
    };


  return (
    <IonPage>

      <IonContent
        fullscreen
        className="extra-page"
      >

        <div className="extra-container small">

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
                Preferencias
              </h1>

              <p>
                Personaliza cómo quieres
                consultar los reportes.
              </p>

            </div>

          </header>


          <section className="preferences-card">

            <div className="preference-row">

              <div className="preference-icon">
                <IonIcon
                  icon={
                    checkmarkCircleOutline
                  }
                />
              </div>

              <div className="preference-text">

                <strong>
                  Mostrar resueltos
                </strong>

                <small>
                  Incluye problemas ya
                  solucionados en tus
                  listas.
                </small>

              </div>

              <IonToggle
                checked={
                  preferences
                    .showResolved
                }
                onIonChange={(
                  event
                ) =>
                  updatePreference({
                    showResolved:
                      event.detail
                        .checked,
                  })
                }
              />

            </div>


            <div className="preference-divider" />


            <div className="preference-row">

              <div className="preference-icon">
                <IonIcon
                  icon={
                    swapVerticalOutline
                  }
                />
              </div>

              <div className="preference-text">

                <strong>
                  Más recientes primero
                </strong>

                <small>
                  Ordena los reportes
                  desde el más nuevo.
                </small>

              </div>

              <IonToggle
                checked={
                  preferences
                    .newestFirst
                }
                onIonChange={(
                  event
                ) =>
                  updatePreference({
                    newestFirst:
                      event.detail
                        .checked,
                  })
                }
              />

            </div>

          </section>


          <p className="preference-note">
            Estas preferencias quedan
            guardadas en este dispositivo
            para tu cuenta.
          </p>

        </div>


        <IonToast
          isOpen={
            showToast
          }
          message="Preferencias guardadas"
          duration={1500}
          position="top"
          onDidDismiss={() =>
            setShowToast(false)
          }
        />

      </IonContent>

    </IonPage>
  );
};


export default Preferencias;
