# Mentorship Module Architecture

This document outlines the architecture for the Mentorship Service, which facilitates connections and interactions between mentors and mentees.

## 1. Core Components & Responsibilities

The Mentorship Service will be a dedicated microservice responsible for:

*   **Mentor Directory:** A searchable directory of human mentors with detailed profiles, ratings, and availability.
*   **Booking System:** A system for mentees to book sessions with mentors.
*   **AI Mentor Integration:** Providing a unified interface for the AI Mentor's recommendations and guidance.
*   **Mentorship Programs:** Structured, long-term mentorship tracks with defined goals and schedules.
*   **Peer-to-Peer Mentorship:** A system to facilitate and reward advanced students for mentoring beginners.

## 2. Data Models

The data will be stored in PostgreSQL.

### `mentor_profiles` Table
*   `id` (UUID, Primary Key)
*   `user_id` (UUID, Foreign Key to `users.id`)
*   `bio` (Text)
*   `expertise` (Array of Strings)
*   `hourly_rate` (Decimal, Nullable)
*   `availability` (JSONB, e.g., storing time slots)
*   `average_rating` (Float)

### `mentorship_sessions` Table
*   `id` (UUID, Primary Key)
*   `mentor_id` (UUID)
*   `mentee_id` (UUID)
*   `scheduled_time` (Timestamp)
*   `duration_minutes` (Integer)
*   `status` (Enum: 'PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED')
*   `video_call_link` (String, Nullable)

### `session_reviews` Table
*   `id` (UUID, Primary Key)
*   `session_id` (UUID, Foreign Key to `mentorship_sessions.id`)
*   `rating` (Integer, 1-5)
*   `comment` (Text)

### `mentorship_programs` Table
*   `id` (UUID, Primary Key)
*   `title` (String)
*   `description` (Text)
*   `duration_weeks` (Integer)
*   `mentor_id` (UUID)

### `program_enrollments` Table
*   `program_id` (UUID)
*   `mentee_id` (UUID)

## 3. Key Architectural Patterns

### AI Mentor Integration
*   The Mentorship Service will be the primary consumer of the AI/ML services for mentorship-related tasks.
*   It will provide context (user's progress, goals, recent challenges) to the AI models and receive back personalized roadmaps, project suggestions, and career guidance.
*   This guidance will be stored and presented to the user through the Mentorship Service's API, creating a seamless experience between AI and human mentorship.

### Booking and Scheduling
*   The booking system will need to handle time zone conversions and calendar integrations.
*   We can integrate with a third-party service like **Calendly** for the scheduling UI, or build our own.
*   When a session is booked, the service will generate a unique video call link (e.g., using **Jitsi** or integrating with Google Meet/Zoom APIs).

### Payments for Mentorship
*   Similar to the Projects Marketplace, we will integrate with **Stripe** or **Razorpay** to handle payments for paid mentorship sessions.
*   The service will trigger a payment request when a session is confirmed and handle the payout to the mentor after the session is completed.

### Peer Mentorship & Gamification
*   The service will track peer-to-peer mentorship activities.
*   When a peer mentor receives a positive rating, the Mentorship Service will publish an event to the **message queue**.
*   The **Gamification** logic (which could be part of the Learn Service or a separate service) will consume this event and award XP and badges to the peer mentor.

This architecture provides a flexible and scalable foundation for the multi-faceted mentorship system of Skilldepp.ai.