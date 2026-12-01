import {
  IonContent,
  IonIcon,
  IonPage,
} from "@ionic/react";

import {
  arrowBackOutline,
  locationOutline,
  trashOutline,
} from "ionicons/icons";

import {
  useCallback,
  useState,
} from "react";

import {
  useIonViewWillEnter,
} from "@ionic/react";

import {
  Directory,
  Encoding,
  Filesystem,
} from "@capacitor/filesystem";

import {
  useNavigate,
} from "react-router-dom";

import "./Challenge08.css";

type SavedTrack = {
  id: number;
  date: string;
  distanceMeters: number;
  points: {
    lat: number;
    lng: number;
    timestamp: number;
  }[];
  filename: string;
};

const History:
React.FC = () => {

  const navigate =
    useNavigate();

  const [tracks, setTracks] =
    useState<SavedTrack[]>([]);


  const loadTracks =
    useCallback(
      async () => {

        try {

          const directory =
            await Filesystem.readdir({
              path: "tracks",
              directory:
                Directory.Data,
            });

          const loaded:
          SavedTrack[] = [];

          for (
            const file
            of directory.files
          ) {

            if (
              !file.name.endsWith(
                ".json"
              )
            ) {
              continue;
            }

            const result =
              await Filesystem
                .readFile({
                  path:
                    `tracks/${file.name}`,
                  directory:
                    Directory.Data,
                  encoding:
                    Encoding.UTF8,
                });

            const data =
              JSON.parse(
                String(
                  result.data
                )
              );

            loaded.push({
              ...data,
              filename:
                file.name,
            });
          }

          loaded.sort(
            (a, b) =>
              b.id - a.id
          );

          setTracks(loaded);

        } catch {

          setTracks([]);
        }
      },
      []
    );


  useIonViewWillEnter(() => {
    loadTracks();
  });


  const deleteTrack =
    async (
      filename: string
    ) => {

      await Filesystem.deleteFile({
        path:
          `tracks/${filename}`,
        directory:
          Directory.Data,
      });

      await loadTracks();
    };


  return (
    <IonPage>

      <IonContent
        fullscreen
        className="challenge-page"
      >

        <main className="challenge-container">

          <button
            className="back-button"
            onClick={() =>
              navigate("/tracking")
            }
          >

            <IonIcon
              icon={
                arrowBackOutline
              }
            />

            Volver

          </button>


          <header className="history-header">

            <span>
              RECORRIDOS GUARDADOS
            </span>

            <h1>
              Historial
            </h1>

            <p>
              Los recorridos se almacenan
              localmente como archivos JSON.
            </p>

          </header>


          {tracks.length === 0 ? (

            <section className="empty-history">

              <IonIcon
                icon={
                  locationOutline
                }
              />

              <h2>
                Sin recorridos
              </h2>

              <p>
                Inicia un tracking desde
                el mapa para generar
                tu primer historial.
              </p>

            </section>

          ) : (

            <section className="history-list">

              {tracks.map(
                track => (

                  <article
                    className="history-card"
                    key={track.id}
                  >

                    <div>

                      <span>
                        {new Date(
                          track.date
                        ).toLocaleString()}
                      </span>

                      <h2>
                        {
                          track.distanceMeters
                        }{" "}
                        metros
                      </h2>

                      <p>
                        {
                          track.points
                            .length
                        }{" "}
                        puntos GPS
                      </p>

                    </div>


                    <button
                      className="delete-button"
                      onClick={() =>
                        deleteTrack(
                          track.filename
                        )
                      }
                    >

                      <IonIcon
                        icon={
                          trashOutline
                        }
                      />

                    </button>

                  </article>

                )
              )}

            </section>

          )}

        </main>

      </IonContent>

    </IonPage>
  );
};

export default History;
