# 🚕 Taxi Booking & Tracking Platform

## 📌 Description

Plateforme digitale permettant aux clients de réserver des courses de taxi en ligne et de suivre les chauffeurs en temps réel.

Le système inclut :

* Réservation simple (B2C)
* Gestion d’événements (mariage, transport groupé)
* Suivi en temps réel des chauffeurs (tracking GPS)
* Interface d’administration

---

## 🏗️ Architecture

### 🔹 Backend

* Java 17
* Spring Boot
* Spring Security (JWT)
* WebSocket (tracking temps réel)
* JPA / Hibernate
* Base de données : PostgreSQL / MySQL

### 🔹 Frontend

* Angular 21
* TypeScript
* RxJS
* Leaflet (cartographie avec OpenStreetMap)

---

## ⚙️ Fonctionnalités

### 👤 Client

* Réserver une course
* Réserver pour un événement
* Suivre le taxi en temps réel
* Historique des réservations

### 🚖 Chauffeur

* Recevoir les courses
* Envoyer sa position GPS
* Accepter / refuser une course

### 🛠️ Admin

* Gérer les chauffeurs
* Gérer les clients
* Visualiser les courses
* Statistiques

---

## 🔐 Sécurité

* Authentification JWT
* Rôles : ADMIN / DRIVER / CLIENT
* Protection des API REST

---

## 📡 API (exemples)

### Authentification

POST /api/auth/login

### Réservation

POST /api/bookings
GET /api/bookings/{id}

### Tracking

WebSocket: /topic/locations

---

## 🗺️ Tracking en temps réel

* Utilisation de WebSocket pour envoyer la position des chauffeurs
* Affichage dynamique sur la carte avec Leaflet
* Basé sur OpenStreetMap

---

## 🚀 Installation

### 🔹 Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### 🔹 Frontend

```bash
cd frontend
npm install
ng serve
```

---

## 🌐 Accès

* Frontend : http://localhost:4200
* Backend API : http://localhost:8080

---

## 📁 Structure du projet

```
project/
│
├── backend/
│   └── src/
│
├── frontend/
│   └── src/
│
└── README.md
```

---

## 🔧 Technologies utilisées

* Java / Spring Boot
* Angular
* WebSocket
* JWT
* Leaflet / OpenStreetMap

---

## 📈 Évolutions futures

* Paiement en ligne
* Application mobile (Android / iOS)
* Notifications SMS
* Système de notation des chauffeurs

---

## 👨‍💻 Auteur

Développé par Montassar Trabelsi
Développeur Java / Angular

---

## 📄 Licence

Projet privé – Tous droits réservés
# 📱 Taxi Mobile App (Ionic)

## 📌 Description

Application mobile développée avec Ionic permettant aux clients et chauffeurs d’interagir avec la plateforme de réservation de taxi.

L’application est connectée à un backend Spring Boot et offre des fonctionnalités de réservation, de tracking en temps réel et de gestion des courses.

---

## 🏗️ Technologies utilisées

* Ionic
* Angular
* TypeScript
* Capacitor (accès GPS mobile)
* Leaflet (cartographie)
* WebSocket (temps réel)

---

## ⚙️ Fonctionnalités

### 👤 Client

* Réserver une course
* Voir les taxis disponibles sur la carte
* Suivre le chauffeur en temps réel
* Historique des courses

### 🚖 Chauffeur

* Recevoir les demandes de course
* Accepter / refuser une course
* Envoyer la position GPS en temps réel
* Navigation vers le client

---

## 🔐 Authentification

* Login sécurisé via JWT
* Connexion avec backend Spring Boot

---

## 📡 Communication avec le Backend

* REST API (HTTP)
* WebSocket pour tracking en temps réel

---

## 🗺️ Géolocalisation

* Utilisation du GPS du téléphone via Capacitor
* Affichage sur carte avec Leaflet + OpenStreetMap

---

## 🚀 Installation

### 🔹 Prérequis

* Node.js
* Ionic CLI

```bash id="ionic-install"
npm install -g @ionic/cli
```

### 🔹 Lancer le projet

```bash id="ionic-run"
npm install
ionic serve
```

---

## 📱 Build mobile

### Android

```bash id="ionic-android"
ionic build
npx cap add android
npx cap open android
```

### iOS (Mac uniquement)

```bash id="ionic-ios"
ionic build
npx cap add ios
npx cap open ios
```

---

## 🌐 Configuration API

Modifier l’URL du backend dans :

```id="env-config"
src/environments/environment.ts
```

Exemple :

```ts id="env-example"
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

---

## 📁 Structure du projet

```id="ionic-structure"
src/
├── app/
│   ├── services/
│   ├── pages/
│   ├── models/
│   └── guards/
```

---

## 🔔 Fonctionnalités futures

* Notifications push
* Paiement mobile
* Mode hors ligne (offline)
* Chat client / chauffeur

---

## 👨‍💻 Auteur

Développé par Montassar Trabelsi
Développeur Full Stack (Java / Angular / Ionic)

---

## 📄 Licence

Projet privé – Tous droits réservés
