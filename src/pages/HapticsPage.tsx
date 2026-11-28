import {
  IonContent,
  IonIcon,
  IonPage,
} from "@ionic/react";

import {
  arrowBackOutline,
  pulseOutline,
} from "ionicons/icons";

import { useNavigate } from "react-router-dom";

import {
  Haptics,
  ImpactStyle,
} from "@capacitor/haptics";

import "./Sensors.css";

const HapticsPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <IonPage>
      <IonContent
        fullscreen
        className="sensors-page"
      >
        <main className="sensor-container">

          <button
            className="back-button"
            onClick={() =>
              navigate("/home")
            }
          >
            <IonIcon
              icon={arrowBackOutline}
            />
          </button>

          <div className="page-icon">
            <IonIcon
              icon={pulseOutline}
            />
          </div>

          <h1>Haptics</h1>

          <p className="page-description">
            Genera diferentes respuestas
            hápticas y vibración.
          </p>

          <section className="button-stack">

            <button
              className="primary-button"
              onClick={() =>
                Haptics.impact({
                  style:
                    ImpactStyle.Light,
                })
              }
            >
              Impacto suave
            </button>

            <button
              className="primary-button"
              onClick={() =>
                Haptics.impact({
                  style:
                    ImpactStyle.Medium,
                })
              }
            >
              Impacto medio
            </button>

            <button
              className="primary-button"
              onClick={() =>
                Haptics.impact({
                  style:
                    ImpactStyle.Heavy,
                })
              }
            >
              Impacto fuerte
            </button>

            <button
              className="secondary-button"
              onClick={() =>
                Haptics.vibrate()
              }
            >
              Vibrar
            </button>

          </section>

        </main>
      </IonContent>
    </IonPage>
  );
};

export default HapticsPage;
