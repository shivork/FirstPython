# Community & Social Features Architecture

This document outlines the architecture for the Community Service, which is responsible for all social and collaborative features on the Skilldepp.ai platform.

## 1. Core Components & Responsibilities

The Community Service will be a dedicated microservice responsible for:

*   **Forums & Discussions:** A Q&A-style forum with upvoting, downvoting, and tagging.
*   **Groups & Study Circles:** Management of public and private user groups.
*   **Real-Time Messaging:** Direct and group messaging with support for file sharing.
*   **Activity Feed:** A central feed to display updates from across the platform (new projects, course completions, etc.).
*   **Follower/Connection System:** Managing the social graph of user connections.
*   **Events & Hackathons:** A system for creating, managing, and promoting community events.

## 2. Data Models

The data will be stored in PostgreSQL. For the activity feed, a hybrid approach using a NoSQL database like **MongoDB** or **DynamoDB** could be considered for performance and flexibility, but we will start with PostgreSQL for simplicity.

### `forums_posts` Table
*   `id` (UUID, Primary Key)
*   `author_id` (UUID, Foreign Key to `users.id`)
*   `title` (String)
*   `body` (Text)
*   `tags` (Array of Strings)
*   `upvotes` (Integer)
*   `downvotes` (Integer)

### `forums_comments` Table
*   `id` (UUID, Primary Key)
*   `post_id` (UUID, Foreign Key to `forums_posts.id`)
*   `author_id` (UUID)
*   `body` (Text)
*   `parent_comment_id` (UUID, Nullable, for threading)

### `groups` Table
*   `id` (UUID, Primary Key)
*   `name` (String)
*   `description` (Text)
*   `is_private` (Boolean)
*   `creator_id` (UUID)

### `group_members` Table
*   `group_id` (UUID)
*   `user_id` (UUID)
*   `role` (Enum: 'ADMIN', 'MEMBER')

### `messages` Table
*   `id` (UUID, Primary Key)
*   `sender_id` (UUID)
*   `recipient_id` (UUID, Nullable, for direct messages)
*   `group_id` (UUID, Nullable, for group messages)
*   `content` (Text)
*   `created_at` (Timestamp)

### `user_connections` Table (Follower System)
*   `follower_id` (UUID)
*   `following_id` (UUID)

## 3. Key Architectural Patterns

### Real-Time Messaging and Notifications
*   We will use **WebSockets** for real-time features like chat and live notifications.
*   When a user sends a message, the Community Service will save it to the database and then push the message through the WebSocket server to the recipient(s).
*   This ensures instant communication without the need for constant polling.

### Activity Feed Generation
*   The activity feed requires a "fan-out" architecture for efficiency.
*   When a user performs an action (e.g., completes a project), the relevant service (e.g., Projects Service) will publish an event to the **message queue (RabbitMQ)**.
*   The Community Service will listen for these events.
*   When an event is received, a worker process will:
    1.  Create an activity feed item (e.g., "Shivam completed the 'AI Chatbot' project").
    2.  Identify all followers of that user.
    3.  Push this new item into the feed of each follower.
*   This "fan-out-on-write" approach makes reading the feed very fast, as the user's feed is pre-computed.

### Events and Hackathons
*   The service will manage the lifecycle of events, from creation to registration and participation.
*   It will integrate with the **Notification Service** to send reminders to registered users.
*   For hackathons, it will link to the **Projects Service** to manage project submissions.

This architecture provides a scalable and performant foundation for building a vibrant and interactive community on the Skilldepp.ai platform.