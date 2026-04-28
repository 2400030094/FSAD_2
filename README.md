# AgriConnect Full-Stack Application

AgriConnect is a comprehensive full-stack platform designed to bridge the gap between farmers, agricultural experts, and the public. It empowers farmers to ask critical questions about crop patterns, soils, and pesticides, and receive verified answers from registered experts.

## Technology Stack
- **Backend:** Java 17, Spring Boot 3, Spring Data JPA, Hibernate, JWT Authentication, Spring Security.
- **Frontend:** React.js (Vite), React Router v6, Material-UI (MUI), Axios, custom CSS.
- **Database:** MySQL.

## Project Structure
- `/agriconnect-backend`: Spring Boot application containing REST controllers, services, repositories, filtering, and configuration.
- `/agriconnect-frontend`: React interface utilizing Material UI components with a distinct, rich Glassmorphic aesthetic.

## Setup Instructions

### Prerequisites
1. **Java 17** installed.
2. **Maven** installed (or use the provided `./mvnw` wrapper).
3. **Node.js** (v18+) and npm installed.
4. **MySQL** installed and running on default port `3306`.

### 1. Database Setup
Ensure you have MySQL running locally. Create a new dummy database named `agriconnect`:
```sql
CREATE DATABASE agriconnect;
```
The application connects automatically with username `root` and password `password`. Modify `application.properties` if your MySQL uses different credentials. Tables will be auto-generated upon the first successful run.

### 2. Run the Backend
Open a terminal in the root workspace directory:
```bash
cd agriconnect-backend
./mvnw spring-boot:run
```
The server will start on `http://localhost:8080`.

### 3. Run the Frontend
Open a new terminal window:
```bash
cd agriconnect-frontend
npm install
npm run dev
```
The development server will execute and usually output a URL like `http://localhost:5173`. Open this URL in your web browser.

### 4. Application Flow
- Navigate to the frontend URL to see the enriched landing page.
- Select "Get Started" to register multiple accounts.
- **Roles:**
  - Create an account with the role "Farmer".
  - Create another account with the role "Agricultural Expert".
- Sign in as the Farmer to enter the Farmer Dashboard and post questions.
- Log out, log in as the Expert, and use the Expert Dashboard to supply answers to those queries.

## Design Highlights
The application adheres strictly to modern UI paradigms incorporating dynamic gradient texts, clean translucent "Glassmorphic" floating panes, drop shadows, and responsive sizing using MUI grid templates. Tailored color schemas lean towards authoritative greens and vibrant blues.
