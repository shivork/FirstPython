# Projects Module & Marketplace Architecture

This document outlines the architecture for the Projects Service, which handles project creation, collaboration, showcasing, and monetization.

## 1. Core Components & Responsibilities

The Projects Service will be a dedicated microservice responsible for:

*   **Project Workspace:** Providing an integrated environment for users to create, edit, and manage their projects.
*   **Collaboration:** Enabling real-time co-editing, task management, and communication for team projects.
*   **Version Control:** Automatically saving project versions and allowing rollbacks.
*   **Live Deployment:** Offering tools to deploy projects as live demos.
*   **Marketplace:** A fully-featured marketplace for users to buy and sell project templates and completed projects.
*   **Portfolio Integration:** Syncing a user's projects with their main profile.

## 2. Data Models

The data will be stored in PostgreSQL, with connections to cloud storage for project files.

### `projects` Table
*   `id` (UUID, Primary Key)
*   `owner_id` (UUID, Foreign Key to `users.id`)
*   `title` (String)
*   `description` (Text)
*   `status` (Enum: 'DRAFT', 'IN_PROGRESS', 'SUBMITTED', 'LIVE')
*   `cover_image_url` (String)
*   `demo_url` (String, Nullable)
*   `github_url` (String, Nullable)

### `project_collaborators` Table
*   `id` (Serial, Primary Key)
*   `project_id` (UUID, Foreign Key to `projects.id`)
*   `user_id` (UUID, Foreign Key to `users.id`)
*   `role` (Enum: 'OWNER', 'EDITOR', 'VIEWER')

### `marketplace_listings` Table
*   `id` (UUID, Primary Key)
*   `project_id` (UUID, Foreign Key to `projects.id`)
*   `seller_id` (UUID, Foreign Key to `users.id`)
*   `price` (Decimal)
*   `listing_type` (Enum: 'TEMPLATE', 'COMPLETED_PROJECT')
*   `is_published` (Boolean)

### `project_files` Table
*   `id` (UUID, Primary Key)
*   `project_id` (UUID)
*   `file_name` (String)
*   `file_path` (String, in cloud storage)
*   `version` (Integer)

### `reviews` Table
*   `id` (UUID, Primary Key)
*   `listing_id` (UUID, Foreign Key to `marketplace_listings.id`)
*   `reviewer_id` (UUID)
*   `rating` (Integer, 1-5)
*   `comment` (Text)

## 3. Key Architectural Patterns

### Project Workspace & File Management
*   Project files (code, assets, etc.) will be stored in **AWS S3**.
*   We will implement a versioning system within S3 to manage file history.
*   The integrated code editor will interact with a dedicated set of APIs in the Projects Service to read, write, and manage project files.

### Real-Time Collaboration
*   For features like real-time co-editing and chat, we will use **WebSockets**.
*   A WebSocket server (which can be part of the Projects Service or a separate, small service) will manage connections and broadcast changes to all collaborators in a project session.

### Marketplace & Payments
*   We will integrate with a payment gateway like **Stripe** or **Razorpay** to handle transactions securely.
*   The Projects Service will manage the creation of listings and track sales, but the actual payment processing will be offloaded to the payment provider.
*   A `transactions` table will log all purchases and link them to users and marketplace listings.

### Deployment of Live Demos
*   For deploying projects, we will use a container-based approach.
*   When a user wants to deploy a demo, the service will:
    1.  Package the project files into a **Docker** image.
    2.  Push the image to a container registry (like **Amazon ECR**).
    3.  Run the container on a service like **AWS Fargate** or a small Kubernetes cluster.
    4.  Provide the user with a public URL to their running demo.

This architecture provides a powerful and flexible foundation for the hands-on, portfolio-building, and monetization features of Skilldepp.ai.