import {
  IonContent,
  IonIcon,
  IonPage,
} from "@ionic/react";

import {
  cameraOutline,
  cloudUploadOutline,
  folderOutline,
  informationCircleOutline,
  locationOutline,
  notificationsOutline,
  phonePortraitOutline,
  pulseOutline,
} from "ionicons/icons";

import { useNavigate } from "react-router-dom";

import "./Sensors.css";

const sensors = [
  {
    title: "Geolocation",
    description: "Obtener ubicación GPS",
    icon: locationOutline,
    route: "/geolocation",
  },
  {
    title: "Camera",
    description: "Tomar una fotografía",
    icon: cameraOutline,
    route: "/camera",
  },
  {
    title: "Motion",
    description: "Leer acelerómetro X, Y, Z",
    icon: phonePortraitOutline,
    route: "/motion",
  },
  {
    title: "Device",
    description: "Información del dispositivo",
    icon: informationCircleOutline,
    route: "/device",
  },
  {
    title: "Haptics",
    description: "Vibración y respuesta táctil",
    icon: pulseOutline,
    route: "/haptics",
  },
  {
    title: "Filesystem",
    description: "Crear y leer archivos",
    icon: folderOutline,
    route: "/filesystem",
  },
  {
    title: "Local Notifications",
    description: "Notificaciones locales",
    icon: notificationsOutline,
    route: "/local-notifications",
  },
  {
    title: "Push Notifications",
    description: "Registro de Push Notifications",
    icon: cloudUploadOutline,
    route: "/push-notifications",
  },
];

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <IonPage>
      <IonContent
        fullscreen
        className="sensors-page"
      >
        <main className="home-container">

          <header className="home-header">
            <span>CHALLENGE 07</span>

            <h1>Sensors Lab</h1>

            <p>
              Prueba los sensores y APIs
              nativas del dispositivo.
            </p>
          </header>

          <section className="sensor-grid">

            {sensors.map((sensor) => (
              <button
                type="button"
                key={sensor.title}
                className="sensor-card"
                onClick={() =>
                  navigate(sensor.route)
                }
              >
                <div className="sensor-icon">
                  <IonIcon
                    icon={sensor.icon}
                  />
                </div>

                <div>
                  <strong>
                    {sensor.title}
                  </strong>

                  <span>
                    {sensor.description}
                  </span>
                </div>

                <b>›</b>
              </button>
            ))}

          </section>

        </main>
      </IonContent>
    </IonPage>
  );
};

export default Home;
