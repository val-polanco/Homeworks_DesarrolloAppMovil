import {
  IonContent,
  IonIcon,
  IonPage,
  IonToast,
} from "@ionic/react";

import {
  sendOutline,
} from "ionicons/icons";

import {
  useEffect,
  useState,
} from "react";

import { useAuth } from "../context/AuthContext";

import {
  sendChatMessage,
  subscribeToMessages,
  type ChatMessage,
} from "../services/messages";

import "./Comunidad.css";

const getInitials = (
  name: string
) => {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
};

const getMessageTime = (
  message: ChatMessage
) => {
  if (!message.createdAt) {
    return "Ahora";
  }

  return message.createdAt
    .toDate()
    .toLocaleTimeString(
      "es-CO",
      {
        hour: "numeric",
        minute: "2-digit",
      }
    );
};

const Comunidad: React.FC = () => {
  const { user } = useAuth();

  const [messages, setMessages] =
    useState<ChatMessage[]>([]);

  const [text, setText] =
    useState("");

  const [sending, setSending] =
    useState(false);

  const [showToast, setShowToast] =
    useState(false);

  useEffect(() => {
    const unsubscribe =
      subscribeToMessages(
        (firebaseMessages) => {
          setMessages(
            firebaseMessages
          );
        }
      );

    return unsubscribe;
  }, []);

  const sendMessage = async () => {
    const cleanText =
      text.trim();

    if (
      !cleanText ||
      !user ||
      sending
    ) {
      return;
    }

    try {
      setSending(true);

      await sendChatMessage(
        user.uid,
        user.displayName ??
          user.email ??
          "Usuario UAO",
        cleanText
      );

      setText("");
    } catch (error) {
      console.error(
        "Error enviando mensaje:",
        error
      );

      setShowToast(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <IonPage>
      <IonContent
        fullscreen
        className="community-page"
      >
        <div className="community-layout">

          <header className="community-header">

            <h1>
              Comunidad UAO
            </h1>

            <p>
              Información compartida
              por estudiantes
            </p>

          </header>

          <div className="community-date">
            Hoy
          </div>

          <section className="messages-container">

            {messages.length === 0 && (
              <p>
                Todavía no hay mensajes.
                Sé el primero en escribir.
              </p>
            )}

            {messages.map(
              (message) => {
                const own =
                  message.userId ===
                  user?.uid;

                return (
                  <div
                    key={message.id}
                    className={`message-row ${
                      own
                        ? "own-message-row"
                        : ""
                    }`}
                  >

                    {!own && (
                      <div className="message-avatar">
                        {getInitials(
                          message.userName
                        )}
                      </div>
                    )}

                    <div
                      className={`message-content ${
                        own
                          ? "own-message-content"
                          : ""
                      }`}
                    >

                      {!own && (
                        <strong className="message-name">
                          {
                            message.userName
                          }
                        </strong>
                      )}

                      <div
                        className={`message-bubble ${
                          own
                            ? "own-message"
                            : "other-message"
                        }`}
                      >
                        {message.text}
                      </div>

                      <span className="message-time">
                        {getMessageTime(
                          message
                        )}
                      </span>

                    </div>

                  </div>
                );
              }
            )}

          </section>

          <div className="chat-input-area">

            <input
              type="text"
              value={text}
              onChange={(event) =>
                setText(
                  event.target.value
                )
              }
              onKeyDown={(event) => {
                if (
                  event.key ===
                    "Enter" &&
                  !sending
                ) {
                  sendMessage();
                }
              }}
              placeholder="Escribe un mensaje..."
              maxLength={300}
            />

            <button
              type="button"
              onClick={sendMessage}
              disabled={
                !text.trim() ||
                sending
              }
            >
              <IonIcon
                icon={sendOutline}
              />

              <span>
                {sending
                  ? "Enviando..."
                  : "Enviar"}
              </span>
            </button>

          </div>

        </div>

        <IonToast
          isOpen={showToast}
          message="No se pudo enviar el mensaje"
          color="danger"
          duration={2000}
          position="top"
          onDidDismiss={() =>
            setShowToast(false)
          }
        />

      </IonContent>
    </IonPage>
  );
};

export default Comunidad;