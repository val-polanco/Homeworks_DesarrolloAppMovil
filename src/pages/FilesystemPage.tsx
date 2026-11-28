import {
  IonContent,
  IonIcon,
  IonPage,
} from "@ionic/react";

import {
  arrowBackOutline,
  folderOutline,
} from "ionicons/icons";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Directory,
  Encoding,
  Filesystem,
} from "@capacitor/filesystem";

import "./Sensors.css";

const FILE_NAME =
  "challenge07.txt";

const FilesystemPage: React.FC = () => {
  const navigate = useNavigate();

  const [content, setContent] =
    useState("");

  const [message, setMessage] =
    useState("");

  const createFile = async () => {
    await Filesystem.writeFile({
      path: FILE_NAME,
      directory: Directory.Data,
      encoding: Encoding.UTF8,
      data:
        "Archivo creado desde Challenge 07 - Sensors",
    });

    setMessage(
      "Archivo creado correctamente."
    );
  };

  const readFile = async () => {
    try {
      const result =
        await Filesystem.readFile({
          path: FILE_NAME,
          directory:
            Directory.Data,
          encoding:
            Encoding.UTF8,
        });

      setContent(
        String(result.data)
      );

      setMessage(
        "Archivo leído correctamente."
      );

    } catch (error) {
      console.error(error);

      setMessage(
        "Primero crea el archivo."
      );
    }
  };

  const deleteFile = async () => {
    try {
      await Filesystem.deleteFile({
        path: FILE_NAME,
        directory:
          Directory.Data,
      });

      setContent("");

      setMessage(
        "Archivo eliminado."
      );

    } catch {
      setMessage(
        "El archivo no existe."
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
              icon={folderOutline}
            />
          </div>

          <h1>Filesystem</h1>

          <p className="page-description">
            Escribe, lee y elimina un
            archivo del dispositivo.
          </p>

          <section className="button-stack">

            <button
              className="primary-button"
              onClick={createFile}
            >
              Crear archivo
            </button>

            <button
              className="secondary-button"
              onClick={readFile}
            >
              Leer archivo
            </button>

            <button
              className="danger-button"
              onClick={deleteFile}
            >
              Eliminar archivo
            </button>

          </section>

          {content && (
            <section className="file-result">

              <span>
                Contenido
              </span>

              <p>
                {content}
              </p>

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

export default FilesystemPage;
