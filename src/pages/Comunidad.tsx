import {
  IonContent,
  IonIcon,
  IonPage,
} from "@ionic/react";

import {
  sendOutline,
} from "ionicons/icons";

import { useState } from "react";

import "./Comunidad.css";

interface Message {
  id: number;
  userName: string;
  text: string;
  time: string;
  own?: boolean;
  initials?: string;
}

const initialMessages: Message[] = [
  {
    id: 1,
    userName: "Valeria",
    text: "¿Alguien sabe si el ascensor del edificio académico sigue dañado?",
    time: "7:16 p. m.",
    own: true,
  },
  {
    id: 2,
    userName: "Carlos",
    text: "Sí, todavía está fuera de servicio.",
    time: "7:18 p. m.",
    initials: "CR",
  },
  {
    id: 3,
    userName: "Laura",
    text: "El de la biblioteca sí está funcionando.",
    time: "7:21 p. m.",
    initials: "LM",
  },
];

const Comunidad: React.FC = () => {
  const [messages, setMessages] =
    useState<Message[]>(initialMessages);

  const [text, setText] = useState("");

  const sendMessage = () => {
    const cleanText = text.trim();

    if (!cleanText) return;

    const newMessage: Message = {
      id: Date.now(),
      userName: "Valeria",
      text: cleanText,
      time: new Date().toLocaleTimeString("es-CO", {
        hour: "numeric",
        minute: "2-digit",
      }),
      own: true,
    };

    setMessages((current) => [
      ...current,
      newMessage,
    ]);

    setText("");
  };

  return (
    <IonPage>
      <IonContent fullscreen className="community-page">

        <div className="community-layout">

          <header className="community-header">
            <h1>Comunidad UAO</h1>

            <p>
              Información compartida por estudiantes
            </p>
          </header>

          <div className="community-date">
            Hoy
          </div>

          <section className="messages-container">

            {messages.map((message) => (
              <div
                key={message.id}
                className={`message-row ${
                  message.own
                    ? "own-message-row"
                    : ""
                }`}
              >
                {!message.own && (
                  <div className="message-avatar">
                    {message.initials}
                  </div>
                )}

                <div
                  className={`message-content ${
                    message.own
                      ? "own-message-content"
                      : ""
                  }`}
                >
                  {!message.own && (
                    <strong className="message-name">
                      {message.userName}
                    </strong>
                  )}

                  <div
                    className={`message-bubble ${
                      message.own
                        ? "own-message"
                        : "other-message"
                    }`}
                  >
                    {message.text}
                  </div>

                  <span className="message-time">
                    {message.time}
                  </span>
                </div>
              </div>
            ))}

          </section>

          <div className="chat-input-area">
            <input
              type="text"
              value={text}
              onChange={(event) =>
                setText(event.target.value)
              }
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  sendMessage();
                }
              }}
              placeholder="Escribe un mensaje..."
            />

            <button
              type="button"
              onClick={sendMessage}
              disabled={!text.trim()}
            >
              <IonIcon icon={sendOutline} />
              <span>Enviar</span>
            </button>
          </div>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Comunidad;