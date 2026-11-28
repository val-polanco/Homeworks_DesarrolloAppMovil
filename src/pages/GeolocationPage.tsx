import {
  IonContent,
  IonIcon,
  IonPage,
} from "@ionic/react";

import {
  arrowBackOutline,
  locationOutline,
} from "ionicons/icons";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Geolocation,
} from "@capacitor/geolocation";

import {
  Capacitor,
} from "@capacitor/core";

import "./Sensors.css";

const GeolocationPage: React.FC = () => {
  const navigate = useNavigate();

  const [latitude, setLatitude] =
    useState<number | null>(null);

  const [longitude, setLongitude] =
    useState<number | null>(null);

  const [accuracy, setAccuracy] =
    useState<number | null>(null);

  const [message, setMessage] =
    useState("");

  const getLocation = async () => {
    try {
      setMessage(
        "Obteniendo ubicación..."
      );

      if (
        Capacitor.isNativePlatform()
      ) {
        const permission =
          await Geolocation
            .requestPermissions();

        if (
          permission.location !==
            "granted" &&
          permission.coarseLocation !==
            "granted"
        ) {
          setMessage(
            "Permiso de ubicación denegado."
          );

          return;
        }
      }

      const position =
        await Geolocation
          .getCurrentPosition({
            enableHighAccuracy: true,
            timeout: 15000,
          });

      setLatitude(
        position.coords.latitude
      );

      setLongitude(
        position.coords.longitude
      );

      setAccuracy(
        position.coords.accuracy
      );

      setMessage(
        "Ubicación obtenida correctamente."
      );

    } catch (error) {
      console.error(error);

      setMessage(
        "No se pudo obtener la ubicación."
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
              icon={locationOutline}
            />
          </div>

          <h1>Geolocation</h1>

          <p className="page-description">
            Obtiene las coordenadas GPS
            actuales del dispositivo.
          </p>

          <button
            className="primary-button"
            onClick={getLocation}
          >
            Obtener ubicación
          </button>

          {latitude !== null && (
            <section className="data-card">

              <div>
                <span>Latitud</span>
                <strong>
                  {latitude.toFixed(6)}
                </strong>
              </div>

              <div>
                <span>Longitud</span>
                <strong>
                  {longitude?.toFixed(6)}
                </strong>
              </div>

              <div>
                <span>Precisión</span>
                <strong>
                  {accuracy?.toFixed(1)} m
                </strong>
              </div>

            </section>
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

export default GeolocationPage;
