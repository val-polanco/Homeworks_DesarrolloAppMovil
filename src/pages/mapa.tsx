import {
  IonContent,
  IonPage,
  IonToast,
} from "@ionic/react";

import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import "./Mapa.css";

import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  Geolocation,
} from "@capacitor/geolocation";

import {
  supabase,
} from "../services/supabase";


interface Reporte {
  id: number;
  created_at: string;
  user_id: string;
  categoria: string;
  descripcion: string;
  latitud: number;
  longitud: number;
  accel_x: number;
  accel_y: number;
  accel_z: number;
  temperatura_c: number;
  humedad_pct: number;
  elevacion_m: number;
}


interface WeatherData {
  temperatura: number;
  humedad: number;
  elevacion: number;
}


interface RecenterProps {
  lat: number | null;
  lng: number | null;
}


const RecenterMap: React.FC<RecenterProps> = ({
  lat,
  lng,
}) => {
  const map = useMap();

  useEffect(() => {
    if (
      lat !== null &&
      lng !== null
    ) {
      map.setView(
        [lat, lng],
        17
      );
    }
  }, [
    lat,
    lng,
    map,
  ]);

  return null;
};


const Mapa: React.FC = () => {
  const navigate =
    useNavigate();


  const [reportes, setReportes] =
    useState<Reporte[]>([]);


  const [latitude, setLatitude] =
    useState<number | null>(null);

  const [longitude, setLongitude] =
    useState<number | null>(null);


  const [weather, setWeather] =
    useState<WeatherData | null>(
      null
    );


  const [locating, setLocating] =
    useState(false);


  const [toastMessage, setToastMessage] =
    useState("");

  const [toastColor, setToastColor] =
    useState<
      "success" | "danger"
    >("success");

  const [showToast, setShowToast] =
    useState(false);


  const showMessage = (
    message: string,
    color:
      | "success"
      | "danger"
  ) => {
    setToastMessage(message);
    setToastColor(color);
    setShowToast(true);
  };


  /*
    CARGAR REPORTES DESDE SUPABASE
  */
  const loadReports =
    async () => {
      const {
        data,
        error,
      } =
        await supabase
          .from("reportes")
          .select("*")
          .order(
            "created_at",
            {
              ascending: false,
            }
          );


      if (error) {
        console.error(
          "Error cargando reportes:",
          error
        );

        return;
      }


      setReportes(
        (data ?? []) as Reporte[]
      );
    };


  useEffect(() => {
    loadReports();
  }, []);


  /*
    CONSULTAR OPEN-METEO
  */
  const getWeather = async (
    lat: number,
    lng: number
  ): Promise<WeatherData> => {

    const weatherUrl =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${lat}` +
      `&longitude=${lng}` +
      `&current=temperature_2m,relative_humidity_2m`;


    const elevationUrl =
      `https://api.open-meteo.com/v1/elevation` +
      `?latitude=${lat}` +
      `&longitude=${lng}`;


    const [
      weatherResponse,
      elevationResponse,
    ] =
      await Promise.all([
        fetch(weatherUrl),
        fetch(elevationUrl),
      ]);


    if (
      !weatherResponse.ok ||
      !elevationResponse.ok
    ) {
      throw new Error(
        "Error consultando Open-Meteo"
      );
    }


    const weatherData =
      await weatherResponse.json();

    const elevationData =
      await elevationResponse.json();


    return {
      temperatura:
        weatherData.current
          .temperature_2m,

      humedad:
        weatherData.current
          .relative_humidity_2m,

      elevacion:
        elevationData
          .elevation[0],
    };
  };


  /*
    UBICAR DISPOSITIVO
  */
  const handleLocate = async () => {
    try {
      setLocating(true);


      const position =
        await Geolocation
          .getCurrentPosition({
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0,
          });


      const lat =
        position.coords.latitude;

      const lng =
        position.coords.longitude;


      setLatitude(lat);
      setLongitude(lng);


      const weatherResult =
        await getWeather(
          lat,
          lng
        );


      setWeather(
        weatherResult
      );


      /*
        Guardamos temporalmente
        para usarlo después en
        Crear Reporte.
      */
      sessionStorage.setItem(
        "campuswatch-location",
        JSON.stringify({
          latitud: lat,
          longitud: lng,
          temperatura:
            weatherResult
              .temperatura,
          humedad:
            weatherResult
              .humedad,
          elevacion:
            weatherResult
              .elevacion,
        })
      );


      showMessage(
        "Ubicación y clima actualizados",
        "success"
      );

    } catch (error) {
      console.error(
        "Error de ubicación o clima:",
        error
      );


      showMessage(
        "No se pudo obtener la ubicación o el clima. Intenta nuevamente.",
        "danger"
      );

    } finally {
      setLocating(false);
    }
  };


  /*
    CERRAR SESIÓN
  */
  const handleLogout =
    async () => {
      await supabase.auth
        .signOut();

      navigate(
        "/login",
        {
          replace: true,
        }
      );
    };


  return (
    <IonPage>

      <IonContent
        fullscreen
        className="map-page"
      >

        <div className="map-layout">


          {/* HEADER */}
          <header className="map-topbar">

            <div>

              <span className="map-eyebrow">
                CAMPUSWATCH
              </span>

              <h1>
                Mapa del campus
              </h1>

              <p>
                Consulta y reporta
                puntos que necesitan
                atención.
              </p>

            </div>


            <button
              type="button"
              className="logout-button"
              onClick={
                handleLogout
              }
            >
              Salir
            </button>

          </header>


          {/* ACCIONES */}
          <section className="map-actions">

            <button
              type="button"
              className="location-main-button"
              onClick={
                handleLocate
              }
              disabled={
                locating
              }
            >
              {locating
                ? "Obteniendo ubicación..."
                : "⌖ Ubicarme"}
            </button>


            <button
              type="button"
              className="new-report-button"
              onClick={() =>
                navigate(
                  "/reportar"
                )
              }
            >
              + Nuevo reporte
            </button>

          </section>


          {/* DATOS DEL PUNTO */}
          {latitude !== null &&
            longitude !== null &&
            weather && (

              <section className="location-summary">

                <div>
                  <span>
                    Ubicación
                  </span>

                  <strong>
                    {latitude.toFixed(
                      5
                    )}
                    ,
                    {" "}
                    {longitude.toFixed(
                      5
                    )}
                  </strong>
                </div>


                <div>
                  <span>
                    Temperatura
                  </span>

                  <strong>
                    {
                      weather
                        .temperatura
                    }
                    °C
                  </strong>
                </div>


                <div>
                  <span>
                    Humedad
                  </span>

                  <strong>
                    {
                      weather
                        .humedad
                    }
                    %
                  </strong>
                </div>


                <div>
                  <span>
                    Elevación
                  </span>

                  <strong>
                    {
                      weather
                        .elevacion
                    }
                    m
                  </strong>
                </div>

              </section>
            )}


          {/* MAPA */}
          <section className="map-card">

            <MapContainer
              center={[
                3.4516,
                -76.532,
              ]}
              zoom={14}
              className="leaflet-map"
            >

              <TileLayer
                attribution="© OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />


              <RecenterMap
                lat={latitude}
                lng={longitude}
              />


              {/* UBICACIÓN TEMPORAL */}
              {latitude !== null &&
                longitude !== null && (

                  <CircleMarker
                    center={[
                      latitude,
                      longitude,
                    ]}
                    radius={11}
                    pathOptions={{
                      color:
                        "#ffffff",
                      fillColor:
                        "#7c3aed",
                      fillOpacity:
                        1,
                      weight: 4,
                    }}
                  >
                    <Popup>
                      <strong>
                        Tu ubicación
                      </strong>

                      <br />

                      {weather && (
                        <>
                          {
                            weather
                              .temperatura
                          }
                          °C

                          {" · "}

                          {
                            weather
                              .humedad
                          }
                          % humedad
                        </>
                      )}
                    </Popup>
                  </CircleMarker>
                )}


              {/* REPORTES DE SUPABASE */}
              {reportes.map(
                (reporte) => (
                  <CircleMarker
                    key={
                      reporte.id
                    }
                    center={[
                      reporte.latitud,
                      reporte.longitud,
                    ]}
                    radius={9}
                    pathOptions={{
                      color:
                        "#ffffff",
                      fillColor:
                        "#9333ea",
                      fillOpacity:
                        0.95,
                      weight: 3,
                    }}
                  >
                    <Popup>

                      <div className="report-popup">

                        <span>
                          {
                            reporte
                              .categoria
                          }
                        </span>

                        <strong>
                          {
                            reporte
                              .descripcion
                          }
                        </strong>

                        <p>
                          {new Date(
                            reporte
                              .created_at
                          )
                            .toLocaleString(
                              "es-CO"
                            )}
                        </p>

                        <hr />

                        <p>
                          Temperatura:
                          {" "}
                          <b>
                            {
                              reporte
                                .temperatura_c
                            }
                            °C
                          </b>
                        </p>

                        <p>
                          Humedad:
                          {" "}
                          <b>
                            {
                              reporte
                                .humedad_pct
                            }
                            %
                          </b>
                        </p>

                        <p>
                          Elevación:
                          {" "}
                          <b>
                            {
                              reporte
                                .elevacion_m
                            }
                            m
                          </b>
                        </p>

                      </div>

                    </Popup>
                  </CircleMarker>
                )
              )}

            </MapContainer>

          </section>


          <p className="reports-count">
            {reportes.length}
            {" "}
            reportes guardados
          </p>

        </div>


        <IonToast
          isOpen={
            showToast
          }
          message={
            toastMessage
          }
          color={
            toastColor
          }
          duration={2500}
          position="top"
          onDidDismiss={() =>
            setShowToast(false)
          }
        />

      </IonContent>

    </IonPage>
  );
};


export default Mapa;