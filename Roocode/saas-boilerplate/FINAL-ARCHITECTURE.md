# Skilldepp.ai - Final Architecture Blueprint

This document provides the complete and consolidated architectural design for the Skilldepp.ai platform. It merges the individual design documents for each microservice into a single, unified blueprint.

---

## 1. Guiding Vision & Core Principles

The Skilldepp.ai platform will be built on four core pillars:

*   **Learning:** A comprehensive educational hub with courses, interactive labs, AI-powered guidance, and project-based learning.
*   **Earning (Monetization):** A vibrant marketplace where users can buy and sell projects, templates, and mini-courses.
*   **Career:** An end-to-end career pipeline, from an AI-powered resume builder and job matching to interview preparation.
*   **Engagement:** A dynamic social community with forums, hackathons, leaderboards, and collaborative projects.

---

## 2. High-Level Architecture & Technology Stack

We will adopt a **Microservices Architecture** to ensure scalability, flexibility, and resilience.

### High-Level Diagram
```mermaid
graph TD
    subgraph "Client-Side (Frontend)"
        WebApp[Web Application <br> Next.js / React]
        MobileApp[Mobile Application <br> React Native]
    end

    subgraph "Backend Services"
        API_Gateway[API Gateway]
        AuthService[Authentication Service]
        UserService[User & Profile Service]
        LearnService[Learn Service]
        ProjectService[Projects & Marketplace Service]
        CommunityService[Community Service]
        CareerService[Career Service]
        MentorshipService[Mentorship Service]
        AnalyticsService[Analytics Service]
        NotificationService[Notification Service]
        SearchService[Search Service]
    end

    subgraph "Data & Infrastructure"
        Database[Database <br> PostgreSQL]
        Cache[Cache <br> Redis]
        MessageQueue[Message Queue <br> RabbitMQ]
        CloudStorage[Cloud Storage <br> AWS S3]
        SearchEngine[Search Engine <br> Elasticsearch]
        AI_ML_Services[AI/ML Services]
    end

    WebApp --> API_Gateway
    MobileApp --> API_Gateway
    API_Gateway --> |routes requests| AuthService & UserService & LearnService & ProjectService & CommunityService & CareerService & MentorshipService & AnalyticsService & NotificationService & SearchService

    AuthService & UserService & LearnService & ProjectService & CommunityService & CareerService & MentorshipService & AnalyticsService --> Database
    AuthService & UserService & LearnService & ProjectService & CommunityService & CareerService & MentorshipService & AnalyticsService --> Cache
    LearnService & ProjectService & CommunityService & CareerService & MentorshipService & AnalyticsService --> MessageQueue
    UserService & ProjectService --> CloudStorage
    SearchService --> SearchEngine
    LearnService & CareerService & MentorshipService --> AI_ML_Services
```

### Technology Stack
*   **Frontend:** HTML, CSS, JavaScript (with Vue.js or React via CDN), Tailwind CSS
*   **Backend:** Python, FastAPI
*   **Database:** PostgreSQL
*   **Caching:** Redis
*   **Message Queue:** RabbitMQ
*   **Search:** Elasticsearch
*   **AI/ML:** Python, TensorFlow, PyTorch
*   **DevOps:** Docker, Kubernetes, AWS, GitHub Actions

---

## 3. Service Design: User Authentication & Profile

*   **Responsibilities:** Manages user identity, roles (Student, Teacher, Recruiter), data, and security.
*   **Authentication:** JWT-based flow with support for social logins (Google, GitHub) and email/password.
*   **Data Models:** `users`, `user_profiles`, `user_roles`, `skills`, `user_skills`.
*   **Key Patterns:** Role-Based Access Control (RBAC) enforced at the API Gateway.

---

## 4. Service Design: Learn Module

*   **Responsibilities:** Course management, interactive content (video, code labs), assessments, certifications, and gamification.
*   **Data Models:** `courses`, `modules`, `lessons`, `enrollments`, `quizzes`, `questions`, `certificates`.
*   **Key Patterns:**
    *   **Content Delivery:** AWS S3 and a CDN (CloudFront) for video streaming.
    *   **Interactive Code Labs:** Browser-based editor with a secure sandboxed execution environment (e.g., AWS Lambda).
    *   **Gamification:** Event-driven logic using the message queue to award XP and badges asynchronously.

---

## 5. Service Design: Projects & Marketplace

*   **Responsibilities:** Project workspace, real-time collaboration, version control, live deployment, and a marketplace for buying/selling projects.
*   **Data Models:** `projects`, `project_collaborators`, `marketplace_listings`, `project_files`, `reviews`.
*   **Key Patterns:**
    *   **File Management:** AWS S3 for storing project files with versioning.
    *   **Real-Time Collaboration:** WebSockets for co-editing and chat.
    *   **Payments:** Integration with Stripe/Razorpay.
    *   **Live Demos:** Container-based deployment using Docker and AWS Fargate.

---

## 6. Service Design: Community & Social Features

*   **Responsibilities:** Forums, groups, real-time messaging, activity feed, follower system, and events/hackathons.
*   **Data Models:** `forums_posts`, `forums_comments`, `groups`, `group_members`, `messages`, `user_connections`.
*   **Key Patterns:**
    *   **Real-Time Messaging:** WebSockets for instant chat.
    *   **Activity Feed:** A "fan-out-on-write" architecture using the message queue to pre-compute user feeds for fast read performance.

---

## 7. Service Design: Career Module

*   **Responsibilities:** AI-powered resume builder, job/internship board, AI-powered job matching, interview prep, and application tracking.
*   **Data Models:** `resumes`, `job_listings`, `job_applications`, `interview_prep_sessions`.
*   **Key Patterns:**
    *   **AI Resume Builder:** Fetches data from other services via the API Gateway and uses an AI model to enhance content.
    *   **Job Matching:** A recommendation system using ML to calculate match scores between users and jobs.

---

## 8. Service Design: Mentorship System

*   **Responsibilities:** Mentor directory, booking system, AI Mentor integration, structured mentorship programs, and peer-to-peer mentorship.
*   **Data Models:** `mentor_profiles`, `mentorship_sessions`, `session_reviews`, `mentorship_programs`, `program_enrollments`.
*   **Key Patterns:**
    *   **Scheduling:** Integration with third-party calendar services or a custom-built solution.
    *   **Payments:** Integration with Stripe/Razorpay for paid sessions.

---

## 9. Service Design: My Board & Analytics

*   **Responsibilities:** Aggregating data from all other services to power the personalized "My Board" and analytics dashboards.
*   **Architecture:** An event-driven, read-heavy service that listens for events on the message queue and updates its own pre-aggregated database.
*   **Key Patterns:**
    *   **CQRS (Command Query Responsibility Segregation):** Separates the write operations (handled by other services) from the read operations (handled by this service).
    *   **Heavy Caching:** Uses Redis to cache dashboard data for fast load times.

---

## 10. Core Services Design: Search & Notifications

### Notification Service
*   **Architecture:** An event-driven service that consumes events from the message queue and dispatches notifications via multiple channels (in-app WebSockets, email, push).
*   **Key Feature:** User-configurable notification preferences.

### Search Service
*   **Architecture:** Uses Elasticsearch as the core search engine. A data sync process keeps the Elasticsearch index up-to-date with the primary databases.
*   **Key Feature:** Provides a single, unified API for searching across all platform data.