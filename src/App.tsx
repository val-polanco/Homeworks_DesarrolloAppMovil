import {
  IonApp,
  IonButton,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonSearchbar,
  IonSpinner,
  IonTitle,
  IonToolbar,
  setupIonicReact,
} from "@ionic/react";

import {
  searchOutline,
  imagesOutline,
} from "ionicons/icons";

import {
  FormEvent,
  useEffect,
  useState,
} from "react";

import "@ionic/react/css/core.css";
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";
import "@ionic/react/css/padding.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";

import "./App.css";

setupIonicReact();

type Gif = {
  id: string;
  title: string;
  images: {
    fixed_width: {
      url: string;
      width: string;
      height: string;
    };
    original: {
      url: string;
    };
  };
};

type GiphyResponse = {
  data: Gif[];
};

const App: React.FC = () => {
  const [query, setQuery] = useState("cats");
  const [gifs, setGifs] = useState<Gif[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchGifs = async (searchTerm: string) => {
    const cleanQuery = searchTerm.trim();

    if (!cleanQuery) {
      setGifs([]);
      setError("Escribe algo para buscar GIFs.");
      return;
    }

    const apiKey = import.meta.env.VITE_GIPHY_API_KEY;

    if (!apiKey) {
      setError(
        "No se encontró VITE_GIPHY_API_KEY en el archivo .env."
      );
      return;
    }

    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        api_key: apiKey,
        q: cleanQuery,
        limit: "24",
        offset: "0",
        rating: "g",
        lang: "en",
      });

      const response = await fetch(
        `https://api.giphy.com/v1/gifs/search?${params.toString()}`
      );

      if (!response.ok) {
        throw new Error(
          `Error HTTP: ${response.status}`
        );
      }

      const result: GiphyResponse =
        await response.json();

      setGifs(result.data);

      if (result.data.length === 0) {
        setError(
          "No se encontraron GIFs para esta búsqueda."
        );
      }
    } catch (err) {
      console.error(err);

      setError(
        "No fue posible consultar GIPHY. Revisa tu conexión y tu API key."
      );

      setGifs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (
    event: FormEvent
  ) => {
    event.preventDefault();
    searchGifs(query);
  };

  useEffect(() => {
    searchGifs("cats");
  }, []);

  return (
    <IonApp>
      <IonPage>

        <IonHeader>
          <IonToolbar>
            <IonTitle>
              Challenge 09 — GIPHY
            </IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonContent
          fullscreen
          className="giphy-page"
        >
          <main className="giphy-container">

            <section className="hero">
              <div className="hero-icon">
                <IonIcon icon={imagesOutline} />
              </div>

              <span className="challenge-label">
                CHALLENGE 09
              </span>

              <h1>
                GIF Explorer
              </h1>

              <p>
                Busca GIFs utilizando la API de
                GIPHY y Fetch.
              </p>
            </section>

            <form
              className="search-form"
              onSubmit={handleSubmit}
            >
              <IonSearchbar
                value={query}
                placeholder="Busca gatos, memes, videojuegos..."
                debounce={0}
                onIonInput={(event) =>
                  setQuery(
                    event.detail.value ?? ""
                  )
                }
              />

              <IonButton
                type="submit"
                expand="block"
                disabled={loading}
              >
                <IonIcon
                  slot="start"
                  icon={searchOutline}
                />

                Buscar GIFs
              </IonButton>
            </form>

            {loading && (
              <section className="loading-state">
                <IonSpinner name="crescent" />
                <p>Buscando GIFs...</p>
              </section>
            )}

            {!loading && error && (
              <div className="error-message">
                {error}
              </div>
            )}

            {!loading && gifs.length > 0 && (
              <>
                <div className="results-header">
                  <strong>
                    Resultados
                  </strong>

                  <span>
                    {gifs.length} GIFs
                  </span>
                </div>

                <section className="gif-grid">
                  {gifs.map((gif) => (
                    <IonCard
                      className="gif-card"
                      key={gif.id}
                    >
                      <img
                        src={
                          gif.images.fixed_width.url
                        }
                        alt={
                          gif.title ||
                          "GIF de GIPHY"
                        }
                        loading="lazy"
                      />

                      <IonCardContent>
                        <p>
                          {gif.title ||
                            "GIF sin título"}
                        </p>

                        <a
                          href={
                            gif.images.original.url
                          }
                          target="_blank"
                          rel="noreferrer"
                        >
                          Ver original
                        </a>
                      </IonCardContent>
                    </IonCard>
                  ))}
                </section>
              </>
            )}

          </main>
        </IonContent>

      </IonPage>
    </IonApp>
  );
};

export default App;
