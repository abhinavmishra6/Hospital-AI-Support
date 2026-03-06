import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc
} from "firebase/firestore";

const queryCollection = collection(db, "queries");

export const addQuery = async (queryData) => {
  await addDoc(queryCollection, {
    ...queryData,
    status: "pending"
  });
};

export const getQueries = async () => {
  const snapshot = await getDocs(queryCollection);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const updateResponse = async (id, response) => {
  const queryDoc = doc(db, "queries", id);

  await updateDoc(queryDoc, {
    response: response,
    status: "resolved"
  });
};