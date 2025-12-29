import { db } from "./config";
import {
  collection,
  getDocs,
  getDoc,
  doc,
  query,
  where,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

const productsRef = collection(db, "products");
const ordersRef = collection(db, "orders");

export async function getProducts(categoryId) {
  const q = categoryId
    ? query(productsRef, where("category", "==", categoryId))
    : productsRef;

  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getProductById(itemId) {
  const ref = doc(db, "products", itemId);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

export async function createOrder(order) {
  const payload = { ...order, createdAt: serverTimestamp() };
  const docRef = await addDoc(ordersRef, payload);
  return docRef.id;
}
