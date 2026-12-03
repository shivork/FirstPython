# User Authentication & Profile System Design

This document outlines the architecture for the User Authentication and Profile service, which is responsible for managing user identity, roles, data, and security.

## 1. Core Features

*   **Role-Based Identity:** Support for multiple user roles (Student, Teacher, Company/Recruiter, Guest) from the moment of sign-up.
*   **Multiple Authentication Methods:** Social Login (Google, LinkedIn, GitHub), standard email/password, and phone number.
*   **Security:** Two-Factor Authentication (2FA) and secure session management.
*   **Comprehensive User Profile:** A detailed data model to capture all aspects of a user's journey, from skills and projects to social activity and career goals.
*   **Role Switching:** Allow users to hold multiple roles and switch between them.

## 2. Authentication Flow

We will use **JSON Web Tokens (JWT)** for stateless, secure authentication.

```mermaid
sequenceDiagram
    participant Client
    participant AuthService as Authentication Service
    participant SocialProvider as Social Provider (e.g., Google)

    Client->>AuthService: Initiate Social Login (e.g., "Login with Google")
    AuthService-->>Client: Redirect to SocialProvider
    Client->>SocialProvider: User authenticates with credentials
    SocialProvider-->>Client: Redirect back with authorization code
    Client->>AuthService: Send authorization code
    AuthService->>SocialProvider: Exchange code for access token & user info
    SocialProvider-->>AuthService: Return user info
    AuthService->>AuthService: Check if user exists in DB
    alt User is new
        AuthService->>AuthService: Create new user record
    end
    AuthService->>AuthService: Generate JWT (containing user ID, role)
    AuthService-->>Client: Return JWT and user profile data

    Client->>Client: Store JWT securely (e.g., in an HttpOnly cookie)
    Note over Client: For subsequent requests, include JWT in Authorization header.
```

## 3. User Profile Data Model

The user profile will be stored in a PostgreSQL database. The schema will be designed to be flexible and extensible.

### `users` Table
*   `id` (UUID, Primary Key)
*   `email` (String, Unique)
*   `password_hash` (String, Nullable)
*   `phone_number` (String, Nullable)
*   `created_at` (Timestamp)
*   `updated_at` (Timestamp)

### `user_profiles` Table
*   `user_id` (UUID, Foreign Key to `users.id`)
*   `full_name` (String)
*   `headline` (String)
*   `bio` (Text)
*   `profile_picture_url` (String)
*   `cover_banner_url` (String)
*   `location` (String)
*   `website_url` (String)

### `user_roles` Table
*   `id` (Serial, Primary Key)
*   `user_id` (UUID, Foreign Key to `users.id`)
*   `role` (Enum: 'STUDENT', 'TEACHER', 'RECRUITER', 'GUEST')
*   `is_active` (Boolean) - Indicates the user's current role.

### `skills` and `user_skills` Tables (Many-to-Many)
*   **skills**: `id`, `name`
*   **user_skills**: `user_id`, `skill_id`, `proficiency_level` (Enum: 'BEGINNER', 'INTERMEDIATE', 'ADVANCED'), `endorsements_count`

### Other Related Data
The profile will also link to other services:
*   **Projects:** A list of project IDs from the Project Service.
*   **Courses:** A list of course enrollment records from the Learn Service.
*   **Certificates:** A list of certificate IDs.
*   **Community Activity:** Follower/following counts, post counts, etc., from the Community Service.

## 4. Role-Based Access Control (RBAC)

We will implement RBAC at the API Gateway level.

*   The JWT will contain the user's current active role.
*   The API Gateway will inspect the token on every incoming request.
*   Based on the role and the requested endpoint, the gateway will either allow or deny access.
*   For example, a user with the 'STUDENT' role cannot access endpoints for creating courses, while a 'TEACHER' can.

This design provides a secure and scalable foundation for managing users and their rich profiles, which is central to the Skilldepp.ai experience.