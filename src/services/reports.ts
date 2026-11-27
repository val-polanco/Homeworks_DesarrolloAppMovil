import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  updateDoc,
  type Timestamp,
} from "firebase/firestore";

import { db } from "./firebase";

export interface NewReport {
  userId: string;
  userName: string;
  category: string;
  description: string;
  locationName: string;
  mapX?: number;
  mapY?: number;
  latitude?: number;
  longitude?: number;
}

export interface Report {
  id: string;
  userId: string;
  userName: string;
  category: string;
  description: string;
  locationName: string;
  status: string;
  confirmations: number;
  confirmedBy: string[];
  mapX?: number;
  mapY?: number;
  latitude?: number;
  longitude?: number;
  createdAt?: Timestamp | null;
}



export const createReport = async (
  report: NewReport
) => {
  const docRef = await addDoc(
    collection(db, "reports"),
    {
      ...report,
      status: "reported",
      confirmations: 0,
      confirmedBy: [],
      createdAt: serverTimestamp(),
    }
  );

  return docRef.id;
};

export const subscribeToReports = (
  callback: (reports: Report[]) => void
) => {
  const reportsQuery = query(
    collection(db, "reports"),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(reportsQuery, (snapshot) => {
    const reports = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Report, "id">),
    }));

    callback(reports);
  });
};


export const confirmReport = async (
  reportId: string,
  userId: string
) => {
  const reportRef = doc(
    db,
    "reports",
    reportId
  );

  await runTransaction(
    db,
    async (transaction) => {
      const snapshot =
        await transaction.get(
          reportRef
        );

      if (!snapshot.exists()) {
        throw new Error(
          "El reporte no existe"
        );
      }

      const data = snapshot.data();

      const confirmedBy:
        string[] =
        data.confirmedBy ?? [];

      if (
        confirmedBy.includes(userId)
      ) {
        throw new Error(
          "Ya confirmaste este reporte"
        );
      }

      transaction.update(
        reportRef,
        {
          confirmations:
            (data.confirmations ?? 0) +
            1,

          confirmedBy: [
            ...confirmedBy,
            userId,
          ],
        }
      );
    }
  );
};


export const resolveReport = async (
  reportId: string
) => {
  const reportRef = doc(
    db,
    "reports",
    reportId
  );

  await updateDoc(reportRef, {
    status: "resolved",
  });
};