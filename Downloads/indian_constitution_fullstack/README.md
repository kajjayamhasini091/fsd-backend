# 🇮🇳 Indian Constitution Portal — Full Stack App

A combined React frontend + Spring Boot backend for exploring the Indian Constitution, with **freemium access control** and **AI-powered assistance**.

## Features

### Public (No Login Required)
- Browse constitutional articles (limited preview)
- Read about Fundamental Rights (limited preview)
- View homepage

### After Login (Free Account)
- Full access to all 395 Articles
- Complete Fundamental Rights guide
- Unlimited Quiz attempts
- **AI Constitutional Assistant** powered by Claude AI

### Freemium Access Logic
- Guests get 3 free page views before being prompted to sign in
- Quiz and AI Assistant require login
- Banner appears after free limit is reached

## Project Structure

```
/frontend        → React + Vite frontend
/backend         → Spring Boot backend (Java)
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Runs on: http://localhost:5173

## Backend Setup

```bash
cd backend
./mvnw spring-boot:run
```

Requires:
- Java 17+
- MySQL running at localhost:3306
- Database: `project_db` (create it first)

Configure in `src/main/resources/application.properties`:
```
spring.datasource.url=jdbc:mysql://localhost:3306/project_db
spring.datasource.username=root
spring.datasource.password=root
server.port=9090
```

## AI Setup

The AI Assistant calls the Anthropic API via the frontend. You need to configure your API key in the Claude.ai environment or proxy server.

> **Note**: For production, never expose API keys in the frontend. Use a backend proxy.

## Tech Stack

- **Frontend**: React 18, Vite, React Router DOM
- **Backend**: Spring Boot 3, Spring Security, JWT, JPA/Hibernate, MySQL
- **AI**: Claude (claude-sonnet-4-20250514)
