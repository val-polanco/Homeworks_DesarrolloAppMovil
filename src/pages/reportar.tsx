import {
  IonContent,
  IonPage,
  IonToast,
} from "@ionic/react";

import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  Motion,
} from "@capacitor/motion";

import type {
  PluginListenerHandle,
} from "@capacitor/core";

import {
  supabase,
} from "../services/supabase";

import "./Reportar.css";


interface LocationData {
  latitud: number;
  longitud: number;
  temperatura: number;
  humedad: number;
  elevacion: number;
}


interface AccelData {
  x: number;
  y: number;
  z: number;
}


const Reportar: React.FC = () => {
  const navigate =
    useNavigate();


  const [
    locationData,
    setLocationData,
  ] =
    useState<LocationData | null>(
      null
    );


  const [
    liveAccel,
    setLiveAccel,
  ] =
    useState<AccelData | null>(
      null
    );


  const [
    finalAccel,
    setFinalAccel,
  ] =
    useState<AccelData | null>(
      null
    );


  const [
    measuring,
    setMeasuring,
  ] =
    useState(false);


  const [
    categoria,
    setCategoria,
  ] =
    useState("");


  const [
    descripcion,
    setDescripcion,
  ] =
    useState("");


  const [
    saving,
    setSaving,
  ] =
    useState(false);


  const [
    showToast,
    setShowToast,
  ] =
    useState(false);


  const [
    toastMessage,
    setToastMessage,
  ] =
    useState("");


  const [
    toastColor,
    setToastColor,
  ] =
    useState<
      "success" | "danger"
    >("success");


  /*
    CARGAR UBICACIÓN Y CLIMA
    CAPTURADOS DESDE EL MAPA
  */
  useEffect(() => {
    const stored =
      sessionStorage.getItem(
        "campuswatch-location"
      );


    if (!stored) {
      return;
    }


    try {
      const parsed =
        JSON.parse(
          stored
        ) as LocationData;


      setLocationData(
        parsed
      );

    } catch (error) {
      console.error(
        "Error leyendo ubicación:",
        error
      );
    }
  }, []);


  const showMessage = (
    message: string,
    color:
      | "success"
      | "danger"
  ) => {
    setToastMessage(
      message
    );

    setToastColor(
      color
    );

    setShowToast(
      true
    );
  };


  /*
    ACELERÓMETRO:
    ESCUCHAR DURANTE
    EXACTAMENTE 3 SEGUNDOS
  */
  const captureMotion =
    async () => {

      if (measuring) {
        return;
      }


      try {
        setMeasuring(
          true
        );

        setLiveAccel(
          null
        );

        setFinalAccel(
          null
        );


        let lastSample:
          AccelData | null =
          null;


        let handler:
          PluginListenerHandle |
          null =
          null;


        handler =
          await Motion.addListener(
            "accel",
            (event) => {

              const source =
                event
                  .accelerationIncludingGravity ??
                event.acceleration;


              if (!source) {
                return;
              }


              const sample: AccelData = {
                x:
                  Number(
                    source.x ?? 0
                  ),

                y:
                  Number(
                    source.y ?? 0
                  ),

                z:
                  Number(
                    source.z ?? 0
                  ),
              };


              lastSample =
                sample;


              setLiveAccel(
                sample
              );
            }
          );


        /*
          MANTENER LA ESCUCHA
          DURANTE 3 SEGUNDOS
        */
        await new Promise(
          (resolve) =>
            setTimeout(
              resolve,
              3000
            )
        );


        if (handler) {
          await handler.remove();
        }


        if (
          lastSample === null
        ) {
          throw new Error(
            "No se recibió información del acelerómetro"
          );
        }


        setFinalAccel(
          lastSample
        );


        showMessage(
          "Movimiento capturado correctamente",
          "success"
        );

      } catch (error) {
        console.error(
          "Error capturando acelerómetro:",
          error
        );


        await Motion
          .removeAllListeners();


        showMessage(
          "No se pudo leer el acelerómetro. Intenta nuevamente.",
          "danger"
        );

      } finally {
        setMeasuring(
          false
        );
      }
    };


  /*
    VALIDAR QUE LOS
    TRES PASOS ESTÉN LISTOS
  */
  const canSave =
    locationData !== null &&
    finalAccel !== null &&
    categoria !== "" &&
    descripcion
      .trim()
      .length >= 5 &&
    !saving;


  /*
    GUARDAR REPORTE
    EN SUPABASE
  */
  const saveReport =
    async () => {

      if (
        !canSave ||
        !locationData ||
        !finalAccel
      ) {
        showMessage(
          "Completa los tres pasos antes de guardar.",
          "danger"
        );

        return;
      }


      try {
        setSaving(
          true
        );


        const {
          data: {
            session,
          },
        } =
          await supabase
            .auth
            .getSession();


        const user =
          session?.user;


        if (!user) {
          throw new Error(
            "No hay una sesión activa"
          );
        }


        const {
          error,
        } =
          await supabase
            .from(
              "reportes"
            )
            .insert({
              user_id:
                user.id,

              categoria,

              descripcion:
                descripcion
                  .trim(),

              latitud:
                locationData
                  .latitud,

              longitud:
                locationData
                  .longitud,

              accel_x:
                finalAccel.x,

              accel_y:
                finalAccel.y,

              accel_z:
                finalAccel.z,

              temperatura_c:
                locationData
                  .temperatura,

              humedad_pct:
                locationData
                  .humedad,

              elevacion_m:
                locationData
                  .elevacion,
            });


        if (error) {
          throw error;
        }


        showMessage(
          "Reporte guardado correctamente",
          "success"
        );


        /*
          BORRAMOS EL PUNTO TEMPORAL
          PARA OBLIGAR A CAPTURAR
          UNA UBICACIÓN NUEVA
          EN EL SIGUIENTE REPORTE.
        */
        sessionStorage.removeItem(
          "campuswatch-location"
        );


        setTimeout(
          () => {
            navigate(
              "/mapa",
              {
                replace: true,
              }
            );
          },
          900
        );

      } catch (error: any) {
        console.error(
          "Error guardando reporte:",
          error
        );


        showMessage(
          error?.message ??
            "No se pudo guardar. Intenta nuevamente.",
          "danger"
        );

      } finally {
        setSaving(
          false
        );
      }
    };


  return (
    <IonPage>

      <IonContent
        fullscreen
        className="report-page"
      >

        <div className="report-layout">


          {/* HEADER */}
          <header className="report-topbar">

            <button
              type="button"
              className="back-button"
              onClick={() =>
                navigate(
                  "/mapa"
                )
              }
            >
              ←
            </button>


            <div>

              <span>
                CAMPUSWATCH
              </span>

              <h1>
                Nuevo reporte
              </h1>

              <p>
                Completa los tres
                pasos para registrar
                el hallazgo.
              </p>

            </div>

          </header>


          {/* INDICADOR */}
          <section className="steps-row">

            <div
              className={
                locationData
                  ? "step ready"
                  : "step"
              }
            >
              <b>1</b>

              <span>
                Ubicación
              </span>
            </div>


            <div
              className={
                finalAccel
                  ? "step ready"
                  : "step"
              }
            >
              <b>2</b>

              <span>
                Movimiento
              </span>
            </div>


            <div
              className={
                categoria &&
                descripcion
                  .trim()
                  .length >= 5

                  ? "step ready"
                  : "step"
              }
            >
              <b>3</b>

              <span>
                Hallazgo
              </span>
            </div>

          </section>


          {/* PASO 1 */}
          <section className="report-card">

            <div className="card-heading">

              <div>
                <span>
                  PASO 1
                </span>

                <h2>
                  Capturar ubicación
                </h2>
              </div>


              <div
                className={
                  locationData
                    ? "status-chip success"
                    : "status-chip pending"
                }
              >
                {locationData
                  ? "Listo"
                  : "Pendiente"}
              </div>

            </div>


            {locationData ? (

              <div className="location-grid">

                <div>
                  <span>
                    Latitud
                  </span>

                  <strong>
                    {
                      locationData
                        .latitud
                        .toFixed(
                          5
                        )
                    }
                  </strong>
                </div>
                

                <button
                type="button"
                className="change-location-button"
                onClick={() => navigate("/mapa")}
                >
                 ⌖ Cambiar ubicación
                </button>



                <div>
                  <span>
                    Longitud
                  </span>

                  <strong>
                    {
                      locationData
                        .longitud
                        .toFixed(
                          5
                        )
                    }
                  </strong>
                </div>


                <div>
                  <span>
                    Temperatura
                  </span>

                  <strong>
                    {
                      locationData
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
                      locationData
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
                      locationData
                        .elevacion
                    }
                    m
                  </strong>
                </div>

              </div>

            ) : (

              <div className="missing-location">

                <p>
                  Primero debes obtener
                  la ubicación desde
                  el mapa.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      "/mapa"
                    )
                  }
                >
                  Ir a Ubicarme
                </button>

              </div>
            )}

          </section>


          {/* PASO 2 */}
          <section className="report-card">

            <div className="card-heading">

              <div>
                <span>
                  PASO 2
                </span>

                <h2>
                  Medir movimiento
                </h2>
              </div>


              <div
                className={
                  finalAccel
                    ? "status-chip success"
                    : "status-chip pending"
                }
              >
                {finalAccel
                  ? "Listo"
                  : "Pendiente"}
              </div>

            </div>


            <p className="card-description">
              Mueve el teléfono durante
              tres segundos. Los valores
              X, Y y Z cambiarán en
              tiempo real.
            </p>


            <div className="accel-grid">

              <div>
                <span>
                  X
                </span>

                <strong>
                  {(
                    liveAccel ??
                    finalAccel
                  )?.x.toFixed(
                    3
                  ) ?? "--"}
                </strong>
              </div>


              <div>
                <span>
                  Y
                </span>

                <strong>
                  {(
                    liveAccel ??
                    finalAccel
                  )?.y.toFixed(
                    3
                  ) ?? "--"}
                </strong>
              </div>


              <div>
                <span>
                  Z
                </span>

                <strong>
                  {(
                    liveAccel ??
                    finalAccel
                  )?.z.toFixed(
                    3
                  ) ?? "--"}
                </strong>
              </div>

            </div>


            <button
              type="button"
              className="motion-button"
              onClick={
                captureMotion
              }
              disabled={
                measuring
              }
            >
              {measuring
                ? "Capturando durante 3 segundos..."
                : finalAccel
                  ? "Capturar nuevamente"
                  : "Capturar movimiento"}
            </button>


            {finalAccel &&
              !measuring && (

                <p className="motion-success">
                  Última muestra
                  válida guardada.
                </p>
              )}

          </section>


          {/* PASO 3 */}
          <section className="report-card">

            <div className="card-heading">

              <div>
                <span>
                  PASO 3
                </span>

                <h2>
                  Describir hallazgo
                </h2>
              </div>

            </div>


            <label className="form-label">

              Categoría

              <select
                value={
                  categoria
                }
                onChange={
                  (event) =>
                    setCategoria(
                      event
                        .target
                        .value
                    )
                }
              >
                <option value="">
                  Selecciona una categoría
                </option>

                <option value="Obstáculo">
                  Obstáculo
                </option>

                <option value="Infraestructura">
                  Infraestructura
                </option>

                <option value="Otro">
                  Otro
                </option>
              </select>

            </label>


            <label className="form-label">

              Descripción

              <textarea
                value={
                  descripcion
                }
                onChange={
                  (event) =>
                    setDescripcion(
                      event
                        .target
                        .value
                    )
                }
                maxLength={
                  250
                }
                placeholder="Describe brevemente lo que encontraste..."
              />

            </label>


            <p className="character-count">
              {
                descripcion.length
              }
              /250
            </p>

          </section>


          {/* GUARDAR */}
          <button
            type="button"
            className="save-report-button"
            disabled={
              !canSave
            }
            onClick={
              saveReport
            }
          >
            {saving
              ? "Guardando..."
              : "Guardar reporte"}
          </button>


          {!canSave &&
            !saving && (

              <p className="save-help">
                Debes completar
                ubicación,
                acelerómetro,
                categoría y
                descripción.
              </p>
            )}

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
          duration={
            2600
          }
          position="top"
          onDidDismiss={() =>
            setShowToast(
              false
            )
          }
        />

      </IonContent>

    </IonPage>
  );
};


export default Reportar;