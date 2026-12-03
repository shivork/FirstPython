# Core Services Architecture: Search & Notifications

This document outlines the architecture for two core, cross-cutting services: the Notification Service and the Search Service.

---

## 1. Notification Service

The Notification Service is responsible for managing and delivering all user-facing notifications across multiple channels (in-app, email, push).

### Core Responsibilities
*   **Notification Management:** A central place to create, manage, and track notifications.
*   **Multi-Channel Delivery:** Support for in-app notifications (via WebSockets), email, and mobile push notifications.
*   **User Preferences:** Allow users to customize which notifications they receive on each channel.

### Architecture

```mermaid
graph TD
    subgraph "Event-Producing Services"
        LearnService
        ProjectService
        CommunityService
        CareerService
    end

    subgraph "Notification Service"
        MessageQueue[Message Queue <br> RabbitMQ]
        NotificationConsumer[Event Consumer]
        NotificationDB[Database <br> PostgreSQL]
        Dispatcher
        EmailService[Email Service <br> e.g., AWS SES]
        PushService[Push Notification Service <br> e.g., Firebase]
        WebSocketService[WebSocket Service]
    end

    subgraph "User"
        Client[Web/Mobile App]
    end

    LearnService -- Publishes 'quiz.graded' event --> MessageQueue
    ProjectService -- Publishes 'project.sold' event --> MessageQueue
    CommunityService -- Publishes 'new.mention' event --> MessageQueue
    CareerService -- Publishes 'interview.scheduled' event --> MessageQueue

    MessageQueue --> NotificationConsumer
    NotificationConsumer --> NotificationDB
    NotificationConsumer --> Dispatcher

    Dispatcher --> EmailService
    Dispatcher --> PushService
    Dispatcher --> WebSocketService

    WebSocketService -- Real-time notification --> Client```

**Flow:**
1.  Any microservice can publish a notification event (e.g., `project.sold`) to the **message queue**.
2.  The **Notification Consumer** processes the event, creates a notification record in its database, and passes it to the **Dispatcher**.
3.  The **Dispatcher** checks the user's preferences and sends the notification to the appropriate channel(s):
    *   **In-app:** Pushes a message via the **WebSocket Service**.
    *   **Email:** Uses a service like **AWS SES** to send an email.
    *   **Push:** Uses a service like **Firebase Cloud Messaging** to send a push notification.

---

## 2. Search Service

The Search Service provides a unified, powerful search experience across the entire platform, covering courses, projects, users, community posts, and more.

### Core Responsibilities
*   **Data Indexing:** Aggregate and index data from various microservices into a dedicated search engine.
*   **Unified Search API:** Provide a single API endpoint for all search queries.
*   **Relevance & Ranking:** Implement algorithms for ranking search results based on relevance.

### Architecture

We will use **Elasticsearch** as our core search engine due to its power, scalability, and rich feature set.

```mermaid
graph TD
    subgraph "Data-Owning Services"
        LearnServiceDB[Learn DB]
        ProjectServiceDB[Projects DB]
        UserServiceDB[Users DB]
        CommunityServiceDB[Community DB]
    end

    subgraph "Search Service"
        DataSyncProcess[Data Sync Process]
        Elasticsearch[Elasticsearch Cluster]
        SearchAPI[Search API]
    end

    subgraph "Client"
        ClientApp[Web/Mobile App]
    end

    DataSyncProcess -- Reads from --> LearnServiceDB
    DataSyncProcess -- Reads from --> ProjectServiceDB
    DataSyncProcess -- Reads from --> UserServiceDB
    DataSyncProcess -- Reads from --> CommunityServiceDB

    DataSyncProcess -- Writes to --> Elasticsearch

    ClientApp -- Search query --> SearchAPI
    SearchAPI -- Queries --> Elasticsearch
    Elasticsearch -- Returns results --> SearchAPI
    SearchAPI -- Returns results --> ClientApp
```

**Flow (Data Indexing):**
1.  A **Data Sync Process** (which can be a set of scheduled jobs or event-driven workers) is responsible for keeping Elasticsearch in sync with the primary databases.
2.  This process will periodically poll the databases of other microservices for changes or listen to events on the message queue.
3.  It then transforms the data into a format suitable for searching and indexes it in **Elasticsearch**. For example, a `course` document in Elasticsearch would contain the title, description, category, and teacher's name.

**Flow (Search Query):**
1.  The client sends a search query to the **Search API**.
2.  The Search API constructs a query for **Elasticsearch**, potentially adding filters, sorting, and ranking logic.
3.  Elasticsearch returns the results, and the API formats them for the client.

This design for core services ensures that notifications are handled reliably and asynchronously, while search is powerful, fast, and decoupled from the primary application databases.