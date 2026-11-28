import {
  IonContent,
  IonIcon,
  IonPage,
} from "@ionic/react";

import {
  arrowBackOutline,
  notificationsOutline,
} from "ionicons/icons";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  LocalNotifications,
} from "@capacitor/local-notifications";

import "./Sensors.css";

const LocalNotificationsPage:
React.FC = () => {

  const navigate = useNavigate();

  const [message, setMessage] =
    useState("");

  const sendNotification =
    async () => {

      try {
        const permission =
          await LocalNotifications
            .requestPermissions();

        if (
          permission.display !==
          "granted"
        ) {
          setMessage(
            "Permiso de notificaciones denegado."
          );

          return;
        }

        await LocalNotifications
          .schedule({
            notifications: [
              {
                id: 7,
                title:
                  "Challenge 07",
                body:
                  "¡La notificación local funciona correctamente!",
              },
            ],
          });

        setMessage(
          "Notificación enviada."
        );

      } catch (error) {
        console.error(error);

        setMessage(
          "No se pudo enviar la notificación."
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
                notificationsOutline
              }
            />
          </div>

          <h1>
            Local Notifications
          </h1>

          <p className="page-description">
            Solicita permiso y genera una
            notificación desde el propio
            dispositivo.
          </p>

          <button
            className="primary-button"
            onClick={
              sendNotification
            }
          >
            Enviar notificación
          </button>

          {message && (
            <p className="result-message">
              {message}
            </p>
          )}

        </main>

      </IonContent>

    </IonPage>
  );
};

export default LocalNotificationsPage;
