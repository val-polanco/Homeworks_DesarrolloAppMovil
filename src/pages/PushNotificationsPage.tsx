import {
  IonContent,
  IonIcon,
  IonPage,
} from "@ionic/react";

import {
  arrowBackOutline,
  cloudUploadOutline,
} from "ionicons/icons";

import {
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import {
  PushNotifications,
} from "@capacitor/push-notifications";

import type {
  PluginListenerHandle,
} from "@capacitor/core";

import "./Sensors.css";

const PushNotificationsPage:
React.FC = () => {

  const navigate = useNavigate();

  const [token, setToken] =
    useState("");

  const [message, setMessage] =
    useState(
      "Pulsa registrar para solicitar permisos."
    );

  useEffect(() => {
    const handles:
      PluginListenerHandle[] = [];

    const setup = async () => {

      handles.push(
        await PushNotifications
          .addListener(
            "registration",
            (result) => {
              setToken(
                result.value
              );

              setMessage(
                "Dispositivo registrado correctamente."
              );
            }
          )
      );

      handles.push(
        await PushNotifications
          .addListener(
            "registrationError",
            (error) => {
              console.error(error);

              setMessage(
                "No se pudo obtener el token Push."
              );
            }
          )
      );

      handles.push(
        await PushNotifications
          .addListener(
            "pushNotificationReceived",
            (notification) => {
              setMessage(
                `Notificación recibida: ${
                  notification.title ??
                  "Sin título"
                }`
              );
            }
          )
      );
    };

    setup();

    return () => {
      handles.forEach(
        (handle) => {
          handle
            .remove()
            .catch(() => {});
        }
      );
    };
  }, []);


  const registerPush =
    async () => {

      try {
        const permission =
          await PushNotifications
            .requestPermissions();

        if (
          permission.receive !==
          "granted"
        ) {
          setMessage(
            "Permiso de Push Notifications denegado."
          );

          return;
        }

        setMessage(
          "Registrando dispositivo..."
        );

        await PushNotifications
          .register();

      } catch (error) {
        console.error(error);

        setMessage(
          "Para obtener el token Push se requiere la configuración de Firebase/FCM en Android."
        );
      }
    };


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
                cloudUploadOutline
              }
            />
          </div>

          <h1>
            Push Notifications
          </h1>

          <p className="page-description">
            Solicita permisos y registra
            el dispositivo para recibir
            notificaciones Push.
          </p>

          <button
            className="primary-button"
            onClick={registerPush}
          >
            Registrar dispositivo
          </button>

          <p className="result-message">
            {message}
          </p>

          {token && (
            <section className="token-card">

              <span>
                Push Token
              </span>

              <p>
                {token}
              </p>

            </section>
          )}

        </main>

      </IonContent>

    </IonPage>
  );
};

export default PushNotificationsPage;
