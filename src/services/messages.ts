import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  type Timestamp,
} from "firebase/firestore";

import { db } from "./firebase";

export interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  text: string;
  createdAt?: Timestamp | null;
}

export const sendChatMessage = async (
  userId: string,
  userName: string,
  text: string
) => {
  await addDoc(
    collection(db, "messages"),
    {
      userId,
      userName,
      text,
      createdAt: serverTimestamp(),
    }
  );
};

export const subscribeToMessages = (
  callback: (messages: ChatMessage[]) => void
) => {
  const messagesQuery = query(
    collection(db, "messages"),
    orderBy("createdAt", "asc")
  );

  return onSnapshot(
    messagesQuery,
    (snapshot) => {
      const messages =
        snapshot.docs.map((document) => ({
          id: document.id,
          ...(document.data() as Omit<
            ChatMessage,
            "id"
          >),
        }));

      callback(messages);
    }
  );
};