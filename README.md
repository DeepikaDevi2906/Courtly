# ⚖️ Courtly – Legal Case Tracking & Notification System

##  Description

**Courtly** is a full-stack web application that helps users track and manage their court cases in one place. Instead of manually checking court updates, users can register their case details and monitor them through a centralized dashboard.

The platform provides secure authentication, case management, and basic analytics, making it easier to stay organized and informed about legal proceedings.

---

## Features

* User Authentication (Signup/Login using JWT)
* Add & Manage Court Cases (CNR, case details)
* Personalized Dashboard (case count, alerts)
* Delete Registered Cases
* Admin Panel (view total users & cases)
* REST API-based architecture

---

## Tech Stack

### Frontend

* React
* react-router-dom
* HTML, CSS, JavaScript

### Backend

* Node.js
* Express.js

### Authentication

* JSON Web Token (JWT)

### Utilities

* UUID (for unique IDs)
* CORS
* Body-parser

---

## WORKING 

1. Users register using phone number and password through the signup API.
2. On successful login, a JWT token is generated for authentication.
3. The token is required to access all protected routes in the system.
4. Users can add court case details such as CNR, case type, number, year, and party name.
5. The system validates inputs before storing any case data.
6. Duplicate case entries (same CNR for a user) are prevented.
7. Each case is securely linked to the respective user account.
8. The dashboard displays total enrolled cases and basic alert statistics.
9. Users can view all their registered cases and delete them if needed.
10. Admin can monitor overall platform usage including total users and total cases.
