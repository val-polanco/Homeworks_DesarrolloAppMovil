import {
  IonContent,
  IonIcon,
  IonPage,
} from "@ionic/react";

import {
  arrowBackOutline,
  informationCircleOutline,
} from "ionicons/icons";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Device,
} from "@capacitor/device";

import "./Sensors.css";

const DevicePage: React.FC = () => {
  const navigate = useNavigate();

  const [info, setInfo] =
    useState<any>(null);

  const [battery, setBattery] =
    useState<any>(null);

  const loadDevice = async () => {
    const deviceInfo =
      await Device.getInfo();

    const batteryInfo =
      await Device.getBatteryInfo();

    setInfo(deviceInfo);
    setBattery(batteryInfo);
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
                informationCircleOutline
              }
            />
          </div>

          <h1>Device</h1>

          <p className="page-description">
            Consulta información interna
            del teléfono.
          </p>

          <button
            className="primary-button"
            onClick={loadDevice}
          >
            Leer dispositivo
          </button>

          {info && (
            <section className="device-list">

              <div>
                <span>Modelo</span>
                <strong>
                  {info.model ?? "-"}
                </strong>
              </div>

              <div>
                <span>Plataforma</span>
                <strong>
                  {info.platform ?? "-"}
                </strong>
              </div>

              <div>
                <span>Sistema</span>
                <strong>
                  {info.operatingSystem ??
                    "-"}
                </strong>
              </div>

              <div>
                <span>Versión SO</span>
                <strong>
                  {info.osVersion ?? "-"}
                </strong>
              </div>

              <div>
                <span>Fabricante</span>
                <strong>
                  {info.manufacturer ??
                    "-"}
                </strong>
              </div>

              <div>
                <span>Batería</span>
                <strong>
                  {battery?.batteryLevel !=
                  null
                    ? `${Math.round(
                        battery.batteryLevel *
                          100
                      )}%`
                    : "-"}
                </strong>
              </div>

            </section>
          )}

        </main>
      </IonContent>
    </IonPage>
  );
};

export default DevicePage;
