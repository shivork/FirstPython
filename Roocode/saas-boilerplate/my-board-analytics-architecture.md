# My Board & Analytics Architecture

This document outlines the architecture for the Analytics Service, which is responsible for aggregating data from various microservices to power the "My Board" dashboard and the detailed Analytics pages.

## 1. Core Components & Responsibilities

The Analytics Service will be a dedicated microservice with two primary functions:

*   **Data Aggregation:** It will collect and process data from all other services (Learn, Projects, Career, Community, etc.) to create a unified view of a user's activities and progress.
*   **Data Presentation:** It will expose a set of optimized API endpoints designed specifically for rendering the "My Board" dashboard and the various charts and graphs in the Analytics section.

This service is primarily a **read-heavy** service. It does not own any primary data but instead creates materialized views and summaries of data from other services.

## 2. Data Aggregation Strategy

A key challenge is collecting data from multiple independent microservices without creating tight coupling. We will use an **event-driven architecture**.

```mermaid
graph TD
    subgraph "Data-Owning Services"
        LearnService[Learn Service]
        ProjectService[Projects Service]
        CareerService[Career Service]
        CommunityService[Community Service]
    end

    subgraph "Data Flow"
        MessageQueue[Message Queue <br> RabbitMQ]
    end

    subgraph "Analytics Service"
        AnalyticsConsumer[Event Consumer]
        AnalyticsDB[Analytics Database <br> PostgreSQL]
        AnalyticsAPI[API]
    end

    subgraph "Client"
        Dashboard[My Board / Analytics UI]
    end

    LearnService -- Publishes 'course.completed' event --> MessageQueue
    ProjectService -- Publishes 'project.sold' event --> MessageQueue
    CareerService -- Publishes 'application.updated' event --> MessageQueue
    CommunityService -- Publishes 'new.follower' event --> MessageQueue

    MessageQueue --> AnalyticsConsumer
    AnalyticsConsumer --> AnalyticsDB
    AnalyticsAPI --> AnalyticsDB
    Dashboard --> AnalyticsAPI```

**Flow Description:**
1.  When a significant event occurs in a microservice (e.g., a user completes a course), that service publishes a message to the **message queue (RabbitMQ)**.
2.  The **Analytics Service** has a consumer process that listens for these events.
3.  When an event is received, the consumer updates pre-aggregated tables in its own dedicated **Analytics Database**.

## 3. Data Models (Analytics Database)

The Analytics Service will maintain its own database, optimized for fast reads and queries needed by the dashboards.

### `user_summary` Table
*   `user_id` (UUID, Primary Key)
*   `xp_total` (Integer)
*   `current_streak` (Integer)
*   `courses_completed` (Integer)
*   `projects_live` (Integer)
*   `profile_views` (Integer)
*   `last_updated` (Timestamp)

### `skill_progress` Table
*   `user_id` (UUID)
*   `skill_name` (String)
*   `proficiency_percent` (Integer)

### `time_spent_log` Table (Example of granular data)
*   `user_id` (UUID)
*   `activity_type` (Enum: 'LEARN', 'PROJECT', 'COMMUNITY')
*   `minutes_spent` (Integer)
*   `log_date` (Date)

## 4. Key Architectural Patterns

### CQRS (Command Query Responsibility Segregation)
This architecture is a natural fit for the CQRS pattern.
*   **Commands** (writes) are handled by the individual microservices (Learn, Projects, etc.).
*   **Queries** (reads for the dashboard) are handled by the dedicated Analytics Service.
This separation ensures that the high read traffic on the dashboards does not impact the performance of the transactional services.

### Data Visualization
*   The Analytics API will provide data in a format that is easy to consume by frontend charting libraries (e.g., **Chart.js**, **D3.js**).
*   For complex queries and visualizations, the API can be powered by a data warehousing solution like **ClickHouse** or **Apache Druid** in the future, but we will start with PostgreSQL for simplicity.

### Caching
*   Since dashboard data does not need to be real-time to the millisecond, we can heavily cache the API responses using **Redis**.
*   A user's dashboard data can be cached for a few minutes, significantly reducing database load.

This architecture ensures that the "My Board" and Analytics dashboards are fast, responsive, and provide a comprehensive overview of the user's journey without compromising the performance of the core services.