# Learn Module Architecture

This document outlines the architecture for the Learn Service, which is responsible for all educational features on the Skilldepp.ai platform.

## 1. Core Components & Responsibilities

The Learn Service will be a self-contained microservice with several key responsibilities:

*   **Course Management:** Handling the creation, organization, and delivery of courses, lessons, and learning materials.
*   **Interactive Content:** Supporting various content types, including video, text, and embedded code editors.
*   **Assessments:** Managing quizzes, coding challenges, and auto-grading.
*   **Certification:** Issuing and tracking certificates and skill badges upon course completion.
*   **Gamification:** Calculating and awarding XP, managing streaks, and tracking leaderboard data.
*   **AI Mentor Integration:** Providing hooks for the AI Mentor to offer personalized guidance, hints, and feedback.

## 2. Data Models

The data will be stored in PostgreSQL. The schema will be structured to represent the hierarchy of learning content.

### `courses` Table
*   `id` (UUID, Primary Key)
*   `title` (String)
*   `description` (Text)
*   `category` (String)
*   `difficulty_level` (Enum: 'BEGINNER', 'INTERMEDIATE', 'ADVANCED')
*   `teacher_id` (UUID, Foreign Key to `users.id`)
*   `is_published` (Boolean)

### `modules` Table (Represents sections within a course)
*   `id` (UUID, Primary Key)
*   `course_id` (UUID, Foreign Key to `courses.id`)
*   `title` (String)
*   `order` (Integer)

### `lessons` Table
*   `id` (UUID, Primary Key)
*   `module_id` (UUID, Foreign Key to `modules.id`)
*   `title` (String)
*   `content_type` (Enum: 'VIDEO', 'TEXT', 'QUIZ', 'CODE_LAB')
*   `content_url` or `content_body` (String/Text)
*   `order` (Integer)
### `enrollments` Table
*   `id` (UUID, Primary Key)
*   `user_id` (UUID, Foreign Key to `users.id`)
*   `course_id` (UUID, Foreign Key to `courses.id`)
*   `progress` (Integer, percentage)
*   `completed_at` (Timestamp, Nullable)

### `quizzes` and `questions` Tables
*   **quizzes**: `id`, `lesson_id`, `title`
*   **questions**: `id`, `quiz_id`, `question_text`, `options` (JSONB), `correct_answer`

### `certificates` Table
*   `id` (UUID, Primary Key)
*   `user_id` (UUID)
*   `course_id` (UUID)
*   `issued_at` (Timestamp)
*   `verification_code` (String, Unique)

## 3. Key Architectural Patterns

### Content Delivery
*   Video content will be stored in a cloud storage service like **AWS S3** and streamed via a **Content Delivery Network (CDN)** like AWS CloudFront for fast, global access.
*   Text-based content and quiz data will be served directly from the Learn Service API.

### Interactive Code Labs
*   We will integrate a browser-based code editor (e.g., Monaco Editor).
*   For code execution, we'll use a sandboxing service (like **AWS Lambda** or a dedicated container service) to run user code securely and provide real-time feedback.

### AI Mentor Integration
*   The Learn Service will expose specific endpoints for the AI/ML services.
*   For example, when a student is stuck on a quiz, the frontend can call an `ai/get-hint` endpoint. The Learn Service will then communicate with the AI service, providing context (like the question and the user's past performance), and return the AI-generated hint to the user.

### Gamification Logic
*   The service will listen for events (e.g., `lesson.completed`, `quiz.passed`) using a message queue.
*   When an event is received, a dedicated gamification engine within the service will calculate and update the user's XP, badges, and leaderboard position. This asynchronous approach ensures the main learning flow remains fast.

This architecture provides a robust and scalable foundation for the rich educational experience envisioned for Skilldepp.ai.