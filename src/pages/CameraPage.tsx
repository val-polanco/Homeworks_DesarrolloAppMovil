import {
  IonContent,
  IonIcon,
  IonPage,
} from "@ionic/react";

import {
  arrowBackOutline,
  cameraOutline,
} from "ionicons/icons";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Camera,
  CameraResultType,
  CameraSource,
} from "@capacitor/camera";

import "./Sensors.css";

const CameraPage: React.FC = () => {
  const navigate = useNavigate();

  const [photo, setPhoto] =
    useState<string | null>(null);

  const [message, setMessage] =
    useState("");

  const takePhoto = async () => {
    try {
      const result =
        await Camera.getPhoto({
          quality: 85,
          resultType:
            CameraResultType.Uri,
          source:
            CameraSource.Camera,
          saveToGallery: false,
        });

      setPhoto(
        result.webPath ?? null
      );

      setMessage(
        "Foto capturada correctamente."
      );

    } catch (error) {
      console.error(error);

      setMessage(
        "La cámara fue cancelada o no está disponible."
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
              icon={cameraOutline}
            />
          </div>

          <h1>Camera</h1>

          <p className="page-description">
            Abre la cámara del dispositivo
            y captura una fotografía.
          </p>

          <button
            className="primary-button"
            onClick={takePhoto}
          >
            Abrir cámara
          </button>

          {photo && (
            <img
              src={photo}
              className="camera-preview"
              alt="Foto capturada"
            />
          )}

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

export default CameraPage;
