import {
  IonContent,
  IonIcon,
  IonPage,
} from "@ionic/react";

import {
  arrowBackOutline,
  phonePortraitOutline,
} from "ionicons/icons";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import {
  Motion,
} from "@capacitor/motion";

import type {
  PluginListenerHandle,
} from "@capacitor/core";

import "./Sensors.css";

const MotionPage: React.FC = () => {
  const navigate = useNavigate();

  const listener =
    useRef<PluginListenerHandle | null>(
      null
    );

  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [z, setZ] = useState(0);

  const [active, setActive] =
    useState(false);

  const startMotion = async () => {
    if (listener.current) {
      return;
    }

    listener.current =
      await Motion.addListener(
        "accel",
        (event) => {
          const data =
            event
              .accelerationIncludingGravity ??
            event.acceleration;

          setX(
            Number(data?.x ?? 0)
          );

          setY(
            Number(data?.y ?? 0)
          );

          setZ(
            Number(data?.z ?? 0)
          );
        }
      );

    setActive(true);
  };

  const stopMotion = async () => {
    if (listener.current) {
      await listener.current.remove();
      listener.current = null;
    }

    setActive(false);
  };

  useEffect(() => {
    return () => {
      listener.current
        ?.remove()
        .catch(() => {});
    };
  }, []);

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
              icon={
                phonePortraitOutline
              }
            />
          </div>

          <h1>Motion</h1>

          <p className="page-description">
            Lee en tiempo real los ejes
            X, Y y Z del acelerómetro.
          </p>

          <section className="axis-grid">

            <div>
              <span>X</span>
              <strong>
                {x.toFixed(3)}
              </strong>
            </div>

            <div>
              <span>Y</span>
              <strong>
                {y.toFixed(3)}
              </strong>
            </div>

            <div>
              <span>Z</span>
              <strong>
                {z.toFixed(3)}
              </strong>
            </div>

          </section>

          {!active ? (
            <button
              className="primary-button"
              onClick={startMotion}
            >
              Iniciar sensor
            </button>
          ) : (
            <button
              className="secondary-button"
              onClick={stopMotion}
            >
              Detener sensor
            </button>
          )}

          <p className="result-message">
            {active
              ? "Mueve el teléfono para cambiar los valores."
              : "Sensor detenido."}
          </p>

        </main>
      </IonContent>
    </IonPage>
  );
};

export default MotionPage;
