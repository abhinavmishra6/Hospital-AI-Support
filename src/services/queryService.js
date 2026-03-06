import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  query,
  where
} from "firebase/firestore";

const queryCollection = collection(db, "queries");

export const addQuery = async (queryData) => {
  await addDoc(queryCollection, {
    ...queryData,
    status: "pending",
    response: "",
    createdAt: new Date().toISOString()
  });
};

export const getQueries = async () => {
  const snapshot = await getDocs(queryCollection);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const getQueriesByName = async (name) => {
  const q = query(queryCollection, where("name", "==", name));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const updateResponse = async (id, response) => {
  const queryDoc = doc(db, "queries", id);
  await updateDoc(queryDoc, {
    response: response,
    status: "resolved",
    resolvedAt: new Date().toISOString()
  });
};

