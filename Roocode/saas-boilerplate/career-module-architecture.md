# Career Module Architecture

This document outlines the architecture for the Career Service, which is responsible for all career-related features, including resume building, job matching, and interview preparation.

## 1. Core Components & Responsibilities

The Career Service will be a dedicated microservice responsible for:

*   **Resume Builder:** An AI-powered tool to auto-generate and customize resumes based on a user's profile data.
*   **Job & Internship Board:** A searchable database of job and internship opportunities.
*   **AI-Powered Matching:** A system to match users with relevant opportunities based on their skills and projects.
*   **Interview Prep:** A module with mock interviews, Q&A libraries, and AI-driven feedback.
*   **Application Tracking:** A dashboard for users to track the status of their job applications.

## 2. Data Models

The data will be stored in PostgreSQL.

### `resumes` Table
*   `id` (UUID, Primary Key)
*   `user_id` (UUID, Foreign Key to `users.id`)
*   `template_id` (Integer)
*   `content` (JSONB) - Stores the structured content of the resume (e.g., work experience, education, projects).
*   `ats_score` (Integer, Nullable)

### `job_listings` Table
*   `id` (UUID, Primary Key)
*   `company_id` (UUID, Foreign Key to a `companies` table)
*   `title` (String)
*   `description` (Text)
*   `required_skills` (Array of Strings)
*   `location` (String)
*   `is_remote` (Boolean)

### `job_applications` Table
*   `id` (UUID, Primary Key)
*   `user_id` (UUID)
*   `job_id` (UUID, Foreign Key to `job_listings.id`)
*   `resume_id` (UUID, Foreign Key to `resumes.id`)
*   `status` (Enum: 'APPLIED', 'IN_REVIEW', 'INTERVIEW', 'OFFER', 'REJECTED')
*   `applied_at` (Timestamp)

### `interview_prep_sessions` Table
*   `id` (UUID, Primary Key)
*   `user_id` (UUID)
*   `session_type` (Enum: 'AI_MOCK', 'HUMAN_MENTOR')
*   `questions` (JSONB)
*   `feedback` (Text, from AI or mentor)
*   `score` (Integer)

## 3. Key Architectural Patterns

### AI-Powered Resume Builder
*   The Career Service will fetch data from other services (User Profile, Learn, Projects) via the **API Gateway**.
*   It will then use this data to populate a resume template.
*   An AI/ML model will be used for the "Resume Enhancer" feature, suggesting improvements to wording and highlighting the impact of projects and skills. This could be a fine-tuned language model.

### Job Matching Algorithm
*   The job matching system will be another key application of AI.
*   The process will be:
    1.  **Data Ingestion:** Regularly scrape and ingest job listings from various sources.
    2.  **Feature Extraction:** For both users and jobs, extract key features (skills, experience level, project types).
    3.  **Matching Model:** Use a machine learning model (e.g., a recommendation system based on collaborative filtering or content-based filtering) to calculate a "match score" between each user and job.
    4.  **Serving:** Expose an API endpoint that returns the top-matched jobs for a given user.

### Integration with External Services
*   The service will need to integrate with external job boards or APIs to populate the job listings.
*   For company insights, we might integrate with services like Glassdoor or LinkedIn APIs.

### Application Tracking
*   The application tracking dashboard will be a straightforward CRUD (Create, Read, Update, Delete) interface.
*   The service will send notifications to the user (via the **Notification Service**) when the status of their application changes.

This architecture provides a comprehensive foundation for the career development features of Skilldepp.ai, directly connecting learning efforts to tangible job opportunities.