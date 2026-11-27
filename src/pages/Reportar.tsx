import {
  IonContent,
  IonIcon,
  IonPage,
  IonToast,
} from "@ionic/react";

import {
  accessibilityOutline,
  bulbOutline,
  businessOutline,
  cameraOutline,
  constructOutline,
  cubeOutline,
  ellipsisHorizontalOutline,
  locationOutline,
  refreshOutline,
  sendOutline,
  snowOutline,
  storefrontOutline,
  waterOutline,
} from "ionicons/icons";

import { useState } from "react";

import { Geolocation } from "@capacitor/geolocation";

import {
  Camera,
  CameraResultType,
  CameraSource,
} from "@capacitor/camera";

import { useAuth } from "../context/AuthContext";
import { createReport } from "../services/reports";

import "./Reportar.css";

interface Category {
  id: string;
  label: string;
  icon: string;
}

const categories: Category[] = [
  {
    id: "ascensor",
    label: "Ascensor",
    icon: constructOutline,
  },
  {
    id: "bebedero",
    label: "Bebedero",
    icon: waterOutline,
  },
  {
    id: "maquina",
    label: "Máquina expendedora",
    icon: storefrontOutline,
  },
  {
    id: "bano",
    label: "Baño",
    icon: businessOutline,
  },
  {
    id: "iluminacion",
    label: "Iluminación",
    icon: bulbOutline,
  },
  {
    id: "aire",
    label: "Aire acondicionado",
    icon: snowOutline,
  },
  {
    id: "accesibilidad",
    label: "Accesibilidad",
    icon: accessibilityOutline,
  },
  {
    id: "mobiliario",
    label: "Mobiliario",
    icon: cubeOutline,
  },
  {
    id: "otro",
    label: "Otro",
    icon: ellipsisHorizontalOutline,
  },
];

const Reportar: React.FC = () => {
  const { user } = useAuth();

  const [selectedCategory, setSelectedCategory] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [photoUrl, setPhotoUrl] =
  useState<string | null>(null);

  const [takingPhoto, setTakingPhoto] =
  useState(false);

  const [latitude, setLatitude] =
    useState<number | null>(null);

  const [longitude, setLongitude] =
    useState<number | null>(null);

  const [locating, setLocating] =
    useState(false);

  const [publishing, setPublishing] =
    useState(false);

  const [showToast, setShowToast] =
    useState(false);

  const [toastMessage, setToastMessage] =
    useState("");

  const [toastColor, setToastColor] =
    useState<"success" | "danger">("success");

  const canPublish =
    selectedCategory !== "" &&
    description.trim().length >= 5 &&
    !publishing;

const updateLocation = async () => {
  try {
    setLocating(true);

    const position =
      await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      });

    setLatitude(
      position.coords.latitude
    );

    setLongitude(
      position.coords.longitude
    );

    setToastMessage(
      "Ubicación obtenida correctamente"
    );

    setToastColor("success");
    setShowToast(true);
  } catch (error) {
    console.error(
      "Error obteniendo ubicación:",
      error
    );

    setToastMessage(
      "No se pudo obtener la ubicación"
    );

    setToastColor("danger");
    setShowToast(true);
  } finally {
    setLocating(false);
  }
};

const takePhoto = async () => {
  try {
    setTakingPhoto(true);

    const photo =
      await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType:
          CameraResultType.DataUrl,
        source:
          CameraSource.Prompt,
      });

    if (photo.dataUrl) {
      setPhotoUrl(photo.dataUrl);

      setToastMessage(
        "Foto tomada correctamente"
      );

      setToastColor("success");
      setShowToast(true);
    }
  } catch (error) {
    console.error(
      "Error tomando foto:",
      error
    );

    setToastMessage(
      "No se pudo tomar la foto"
    );

    setToastColor("danger");
    setShowToast(true);
  } finally {
    setTakingPhoto(false);
  }
};

  const publishReport = async () => {
    if (!canPublish) return;

    if (!user) {
      setToastMessage(
        "Debes iniciar sesión para publicar."
      );

      setToastColor("danger");
      setShowToast(true);

      return;
    }

    try {
      setPublishing(true);

      await createReport({
        userId: user.uid,

        userName:
          user.displayName ??
          user.email ??
          "Usuario UAO",

        category: selectedCategory,

        description:
          description.trim(),

        locationName:
          latitude !== null &&
          longitude !== null
            ? "Ubicación GPS"
            : "Plazoleta central",

        latitude:
          latitude ?? undefined,

        longitude:
          longitude ?? undefined,

        mapX: 44,
        mapY: 57,
      });

      setToastMessage(
        "Reporte publicado correctamente"
      );

      setToastColor("success");
      setShowToast(true);

      setSelectedCategory("");
      setDescription("");
      setPhotoUrl(null);
      setLatitude(null);
      setLongitude(null);
    } catch (error) {
      console.error(
        "Error publicando reporte:",
        error
      );

      setToastMessage(
        "No se pudo publicar el reporte"
      );

      setToastColor("danger");
      setShowToast(true);
    } finally {
      setPublishing(false);
    }
  };

  return (
    <IonPage>
      <IonContent
        fullscreen
        className="report-page"
      >
        <div className="report-container">

          <header className="report-header">
            <h1>Nuevo reporte</h1>

            <p>
              Ayúdanos a identificar un problema
              dentro del campus.
            </p>
          </header>

          <div className="report-progress">

            <div className="progress-step active">
              <span>1</span>
              <p>Categoría</p>
            </div>

            <i />

            <div className="progress-step">
              <span>2</span>
              <p>Describe</p>
            </div>

            <i />

            <div className="progress-step">
              <span>3</span>
              <p>Publica</p>
            </div>

          </div>

          <section className="report-section">

            <h2>
              ¿Qué tipo de problema es?
            </h2>

            <div className="categories-grid">

              {categories.map((category) => {
                const isSelected =
                  selectedCategory ===
                  category.id;

                return (
                  <button
                    key={category.id}
                    type="button"
                    className={`category-card ${
                      isSelected
                        ? "selected"
                        : ""
                    }`}
                    onClick={() =>
                      setSelectedCategory(
                        category.id
                      )
                    }
                  >
                    <span className="category-icon">
                      <IonIcon
                        icon={category.icon}
                      />
                    </span>

                    <span className="category-name">
                      {category.label}
                    </span>
                  </button>
                );
              })}

            </div>

          </section>

          <section className="report-section">

            <h2>Describe el problema</h2>

            <textarea
              className="report-textarea"
              value={description}
              onChange={(event) =>
                setDescription(
                  event.target.value
                )
              }
              placeholder="Ej. El bebedero no está suministrando agua."
              maxLength={250}
            />

            <p className="character-counter">
              {description.length}/250
            </p>

          </section>

          <section className="report-section">

            <h2>Ubicación</h2>

            <div className="location-card">

              <div className="location-info">

                <span className="location-icon">
                  <IonIcon
                    icon={locationOutline}
                  />
                </span>

                <div>

                  <span className="location-detected">
                    <i />
                    {latitude !== null
                      ? "Ubicación GPS detectada"
                      : "Ubicación pendiente"}
                  </span>

                  <strong>
                    {latitude !== null &&
                    longitude !== null
                      ? "Ubicación actual"
                      : "Plazoleta central"}
                  </strong>

                  <p>
                    {latitude !== null &&
                    longitude !== null
                      ? `${latitude.toFixed(
                          6
                        )}, ${longitude.toFixed(
                          6
                        )}`
                      : "Campus UAO"}
                  </p>

                </div>

              </div>

              <button
                type="button"
                className="update-location-button"
                onClick={updateLocation}
                disabled={locating}
              >
                <IonIcon
                  icon={refreshOutline}
                />

                {locating
                  ? "Obteniendo..."
                  : "Actualizar ubicación"}
              </button>

            </div>

          </section>

          <section className="report-section">

            <h2>
              Evidencia
              <span> (opcional)</span>
            </h2>

<button
  type="button"
  className={`camera-box ${
    photoUrl
      ? "photo-selected"
      : ""
  }`}
  onClick={takePhoto}
  disabled={takingPhoto}
>
  {photoUrl ? (
    <>
      <img
        src={photoUrl}
        alt="Evidencia del reporte"
        style={{
          width: "100%",
          maxHeight: "220px",
          objectFit: "cover",
          borderRadius: "18px",
        }}
      />

      <strong>
        Foto seleccionada
      </strong>

      <small>
        Toca para cambiar la foto
      </small>
    </>
  ) : (
    <>
      <IonIcon
        icon={cameraOutline}
      />

      <strong>
        {takingPhoto
          ? "Abriendo cámara..."
          : "Tomar foto"}
      </strong>
    </>
  )}
</button>

          </section>

          <button
            type="button"
            className="publish-button"
            disabled={!canPublish}
            onClick={publishReport}
          >
            <IonIcon
              icon={sendOutline}
            />

            {publishing
              ? "Publicando..."
              : "Publicar reporte"}
          </button>

          {!canPublish &&
            !publishing && (
              <p className="publish-help">
                Elige una categoría y describe
                el problema para publicar.
              </p>
            )}

        </div>

        <IonToast
          isOpen={showToast}
          message={toastMessage}
          duration={2000}
          position="top"
          color={toastColor}
          onDidDismiss={() =>
            setShowToast(false)
          }
        />

      </IonContent>
    </IonPage>
  );
};

export default Reportar;