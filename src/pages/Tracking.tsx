import {
  IonContent,
  IonIcon,
  IonPage,
} from "@ionic/react";

import {
  batteryHalfOutline,
  cloudOfflineOutline,
  cloudOutline,
  folderOpenOutline,
  locateOutline,
  pauseOutline,
  playOutline,
  pulseOutline,
} from "ionicons/icons";

import {
  CircleMarker,
  MapContainer,
  Polyline,
  TileLayer,
  useMap,
} from "react-leaflet";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import {
  Geolocation,
} from "@capacitor/geolocation";

import {
  Network,
} from "@capacitor/network";

import {
  Motion,
} from "@capacitor/motion";

import {
  Haptics,
  ImpactStyle,
} from "@capacitor/haptics";

import {
  Device,
} from "@capacitor/device";

import {
  Directory,
  Encoding,
  Filesystem,
} from "@capacitor/filesystem";

import {
  LocalNotifications,
} from "@capacitor/local-notifications";

import type {
  PluginListenerHandle,
} from "@capacitor/core";

import "./Challenge08.css";

type TrackPoint = {
  lat: number;
  lng: number;
  timestamp: number;
};

const DEFAULT_POSITION:
[number, number] = [
  3.3532,
  -76.5225,
];

const RecenterMap = ({
  position,
}: {
  position: [number, number];
}) => {
  const map = useMap();

  useEffect(() => {
    map.setView(position, 17);
  }, [map, position]);

  return null;
};

const Tracking: React.FC = () => {

  const navigate = useNavigate();

  const [position, setPosition] =
    useState<[number, number]>(
      DEFAULT_POSITION
    );

  const [points, setPoints] =
    useState<TrackPoint[]>([]);

  const pointsRef =
    useRef<TrackPoint[]>([]);

  const watchId =
    useRef<string | null>(null);

  const motionListener =
    useRef<PluginListenerHandle | null>(
      null
    );

  const networkListener =
    useRef<PluginListenerHandle | null>(
      null
    );

  const [tracking, setTracking] =
    useState(false);

  const [connected, setConnected] =
    useState(true);

  const [connectionType, setConnectionType] =
    useState("unknown");

  const [moving, setMoving] =
    useState(false);

  const [battery, setBattery] =
    useState<number | null>(null);

  const [message, setMessage] =
    useState(
      "Pulsa iniciar para comenzar el recorrido."
    );

  const [distance, setDistance] =
    useState(0);


  const calculateDistance = (
    a: TrackPoint,
    b: TrackPoint
  ) => {

    const R = 6371000;

    const lat1 =
      (a.lat * Math.PI) / 180;

    const lat2 =
      (b.lat * Math.PI) / 180;

    const dLat =
      ((b.lat - a.lat) *
        Math.PI) /
      180;

    const dLng =
      ((b.lng - a.lng) *
        Math.PI) /
      180;

    const h =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1) *
        Math.cos(lat2) *
        Math.sin(dLng / 2) ** 2;

    return (
      2 *
      R *
      Math.atan2(
        Math.sqrt(h),
        Math.sqrt(1 - h)
      )
    );
  };


  const refreshBattery = async () => {

    try {

      const info =
        await Device.getBatteryInfo();

      if (
        info.batteryLevel !==
        undefined
      ) {
        setBattery(
          Math.round(
            info.batteryLevel * 100
          )
        );
      }

    } catch (error) {
      console.error(error);
    }
  };


  const sendNotification =
    async (
      title: string,
      body: string
    ) => {

      try {

        const permission =
          await LocalNotifications
            .requestPermissions();

        if (
          permission.display !==
          "granted"
        ) {
          return;
        }

        await LocalNotifications.schedule({
          notifications: [
            {
              id: Date.now() % 100000,
              title,
              body,
            },
          ],
        });

      } catch (error) {
        console.error(error);
      }
    };


  const saveTracking = async () => {

    const savedPoints =
      pointsRef.current;

    if (savedPoints.length === 0) {
      return;
    }

    const data = {
      id: Date.now(),
      date:
        new Date().toISOString(),
      distanceMeters:
        Number(
          distance.toFixed(2)
        ),
      points: savedPoints,
    };

    try {

      await Filesystem.writeFile({
        path:
          `tracks/track-${data.id}.json`,
        directory:
          Directory.Data,
        encoding:
          Encoding.UTF8,
        recursive: true,
        data:
          JSON.stringify(
            data,
            null,
            2
          ),
      });

      setMessage(
        "Recorrido guardado en JSON."
      );

    } catch (error) {

      console.error(error);

      setMessage(
        "No se pudo guardar el recorrido."
      );
    }
  };


  const stopTracking =
    async () => {

      if (watchId.current) {

        await Geolocation.clearWatch({
          id: watchId.current,
        });

        watchId.current = null;
      }

      if (motionListener.current) {

        await motionListener
          .current
          .remove();

        motionListener.current =
          null;
      }

      setTracking(false);
      setMoving(false);

      await saveTracking();

      await Haptics.impact({
        style:
          ImpactStyle.Medium,
      });

      await sendNotification(
        "Tracking finalizado",
        "Tu recorrido fue guardado correctamente."
      );
    };


  const startTracking =
    async () => {

      try {

        const network =
          await Network.getStatus();

        if (!network.connected) {

          setMessage(
            "No hay conexión. No se puede iniciar el tracking."
          );

          return;
        }

        await refreshBattery();

        const batteryInfo =
          await Device
            .getBatteryInfo();

        if (
          batteryInfo.batteryLevel !==
            undefined &&
          batteryInfo.batteryLevel <
            0.15
        ) {

          setMessage(
            "Batería demasiado baja para iniciar el tracking."
          );

          await sendNotification(
            "Batería baja",
            "Carga el teléfono antes de iniciar un recorrido."
          );

          return;
        }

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

        pointsRef.current = [];
        setPoints([]);
        setDistance(0);

        await Haptics.impact({
          style:
            ImpactStyle.Heavy,
        });

        setTracking(true);

        setMessage(
          "Tracking activo. Camina con el dispositivo."
        );


        watchId.current =
          await Geolocation
            .watchPosition(
              {
                enableHighAccuracy:
                  true,
                timeout: 10000,
                maximumAge: 2000,
              },
              (
                location,
                error
              ) => {

                if (
                  error ||
                  !location
                ) {
                  return;
                }

                const point:
                TrackPoint = {

                  lat:
                    location.coords.latitude,

                  lng:
                    location.coords.longitude,

                  timestamp:
                    Date.now(),
                };

                const previous =
                  pointsRef
                    .current[
                      pointsRef
                        .current
                        .length -
                      1
                    ];

                if (previous) {

                  const segment =
                    calculateDistance(
                      previous,
                      point
                    );

                  setDistance(
                    current =>
                      current +
                      segment
                  );
                }

                const updated = [
                  ...pointsRef.current,
                  point,
                ];

                pointsRef.current =
                  updated;

                setPoints(updated);

                setPosition([
                  point.lat,
                  point.lng,
                ]);
              }
            );


        motionListener.current =
          await Motion.addListener(
            "accel",
            event => {

              const acceleration =
                event.acceleration;

              if (acceleration) {

                const magnitude =
                  Math.sqrt(
                    (acceleration.x ??
                      0) ** 2 +
                    (acceleration.y ??
                      0) ** 2 +
                    (acceleration.z ??
                      0) ** 2
                  );

                setMoving(
                  magnitude > 0.6
                );

              } else {

                const gravity =
                  event
                    .accelerationIncludingGravity;

                if (gravity) {

                  const magnitude =
                    Math.sqrt(
                      (gravity.x ??
                        0) ** 2 +
                      (gravity.y ??
                        0) ** 2 +
                      (gravity.z ??
                        0) ** 2
                    );

                  setMoving(
                    Math.abs(
                      magnitude -
                        9.81
                    ) > 1.4
                  );
                }
              }
            }
          );

      } catch (error) {

        console.error(error);

        setMessage(
          "No se pudo iniciar el tracking."
        );
      }
    };


  useEffect(() => {

    const setup = async () => {

      const status =
        await Network.getStatus();

      setConnected(
        status.connected
      );

      setConnectionType(
        status.connectionType
      );

      await refreshBattery();

      networkListener.current =
        await Network.addListener(
          "networkStatusChange",
          status => {

            setConnected(
              status.connected
            );

            setConnectionType(
              status.connectionType
            );
          }
        );
    };

    setup();

    return () => {

      networkListener.current
        ?.remove()
        .catch(() => {});

      motionListener.current
        ?.remove()
        .catch(() => {});

      if (watchId.current) {
        Geolocation.clearWatch({
          id: watchId.current,
        }).catch(() => {});
      }
    };

  }, []);


  return (
    <IonPage>

      <IonContent
        fullscreen
        className="challenge-page"
      >

        <main className="challenge-container">

          <header className="challenge-header">

            <div>
              <span>
                CHALLENGE 08
              </span>

              <h1>
                Maps & Sensors
              </h1>

              <p>
                Tracking inteligente usando
                GPS y sensores del dispositivo.
              </p>
            </div>

            <button
              className="history-button"
              onClick={() =>
                navigate("/history")
              }
            >
              <IonIcon
                icon={
                  folderOpenOutline
                }
              />

              Historial
            </button>

          </header>


          <section className="status-grid">

            <div className="status-card">

              <IonIcon
                icon={
                  connected
                    ? cloudOutline
                    : cloudOfflineOutline
                }
              />

              <span>
                Conexión
              </span>

              <strong>
                {connected
                  ? connectionType
                  : "Sin conexión"}
              </strong>

            </div>


            <div className="status-card">

              <IonIcon
                icon={
                  pulseOutline
                }
              />

              <span>
                Movimiento
              </span>

              <strong>
                {moving
                  ? "En movimiento"
                  : "Sin movimiento"}
              </strong>

            </div>


            <div className="status-card">

              <IonIcon
                icon={
                  batteryHalfOutline
                }
              />

              <span>
                Batería
              </span>

              <strong>
                {battery !== null
                  ? `${battery}%`
                  : "--"}
              </strong>

            </div>


            <div className="status-card">

              <IonIcon
                icon={
                  locateOutline
                }
              />

              <span>
                Distancia
              </span>

              <strong>
                {distance.toFixed(1)}
                {" m"}
              </strong>

            </div>

          </section>


          <section className="map-wrapper">

            <MapContainer
              center={position}
              zoom={17}
              className="tracking-map"
            >

              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <RecenterMap
                position={position}
              />

              <CircleMarker
                center={position}
                radius={9}
              />

              {points.length > 1 && (
                <Polyline
                  positions={
                    points.map(
                      point => [
                        point.lat,
                        point.lng,
                      ]
                    )
                  }
                />
              )}

            </MapContainer>

          </section>


          <section className="coordinate-card">

            <div>
              <span>
                Latitud
              </span>

              <strong>
                {position[0]
                  .toFixed(6)}
              </strong>
            </div>

            <div>
              <span>
                Longitud
              </span>

              <strong>
                {position[1]
                  .toFixed(6)}
              </strong>
            </div>

            <div>
              <span>
                Puntos
              </span>

              <strong>
                {points.length}
              </strong>
            </div>

          </section>


          {!tracking ? (

            <button
              className="tracking-button start"
              onClick={startTracking}
              disabled={!connected}
            >

              <IonIcon
                icon={playOutline}
              />

              Iniciar tracking

            </button>

          ) : (

            <button
              className="tracking-button stop"
              onClick={stopTracking}
            >

              <IonIcon
                icon={pauseOutline}
              />

              Detener y guardar

            </button>

          )}


          <p className="tracking-message">
            {message}
          </p>

        </main>

      </IonContent>

    </IonPage>
  );
};

export default Tracking;
