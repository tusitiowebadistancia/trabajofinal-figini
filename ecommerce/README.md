# E-commerce React + Firebase

## Descripción
Single Page Application de e-commerce desarrollada con React. Permite navegar catálogo por categorías, ver detalle de productos, agregar al carrito y finalizar compra generando una orden en Firebase Firestore.

## Tecnologías
- React + Vite
- React Router DOM
- Context API (estado global del carrito)
- Firebase Firestore
- (Estilos: CSS / Bootstrap / MUI)

## Funcionalidades
- Listado dinámico de productos desde Firestore
- Filtrado por categorías
- Detalle de producto
- Selector de cantidad (ItemCount) con validaciones por stock
- Carrito global con Context (unidades, subtotales, total)
- Checkout y generación de orden en Firestore
- Render condicional: loaders, carrito vacío, sin stock
- Muestra ID de orden al finalizar

## Variables de entorno
Crear un `.env` con:
- VITE_FIREBASE_API_KEY
- VITE_FIREBASE_AUTH_DOMAIN
- VITE_FIREBASE_PROJECT_ID
- VITE_FIREBASE_STORAGE_BUCKET
- VITE_FIREBASE_MESSAGING_SENDER_ID
- VITE_FIREBASE_APP_ID

## Scripts
- `npm run dev`
- `npm run build`
- `npm run preview`
