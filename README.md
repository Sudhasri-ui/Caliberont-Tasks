# Mini School Management API

A backend application developed as part of my 4-day backend development learning and implementation schedule at **Caliberont**.

The project focuses on building REST APIs using NestJS, TypeScript and PostgreSQL, with concepts including database integration, validation, API security, multi-tenancy, error handling and API documentation.

## Tech Stack

- **Backend:** Node.js, NestJS, TypeScript
- **Database:** PostgreSQL (Neon)
- **ORM:** TypeORM
- **Validation:** class-validator, NestJS ValidationPipe
- **API Documentation:** Swagger
- **Testing Concepts:** Jest, Supertest
- **Tools:** VS Code, PowerShell, Git, GitHub

## Project Features

- Student management REST APIs
- Create and retrieve student records
- Retrieve students by ID
- Filter students by class
- Pagination support
- DTO-based request validation
- Global exception handling
- Request logging using interceptors
- PostgreSQL database integration
- TypeORM entity and repository integration
- Database transactions (practice endpoint)
- Soft deletion support
- School-level and branch-level data isolation logic
- Request ID middleware
- Swagger API documentation

## Four-Day Learning and Implementation

### Day 1 – TypeScript and Database Fundamentals

Topics covered:
- Introduction to TypeScript
- Variables, functions and interfaces
- Types, enums, classes and objects
- Async/await and Promises
- Decorators
- Relational database fundamentals
- PostgreSQL basics
- Prisma concepts, models and relations

Practical learning:
- TypeScript fundamentals
- Database connectivity concepts
- Understanding backend application structure

### Day 2 – NestJS and REST API Development

Topics covered:
- NestJS architecture
- Modules, controllers and services
- Dependency injection
- REST API design
- HTTP methods and status codes
- Request parameters and query parameters
- DTOs and validation
- TypeORM and database operations
- CRUD operations
- Pagination and filtering
- Database transactions
- Soft deletion

Implementation:
- Created Students module, controller and service.
- Integrated PostgreSQL using TypeORM.
- Implemented student CRUD-related endpoints.
- Added request validation.
- Implemented pagination and class-based filtering.
- Tested successful and invalid API requests.

### Day 3 – Security and Multi-Tenancy

Topics covered:
- Guards and interceptors
- Exception filters
- Authentication and authorization
- JWT fundamentals
- Access and refresh tokens
- Password hashing
- Roles and permissions
- Feature flags
- Multi-tenant architecture
- School-level and branch-level data isolation
- Tenant-aware database queries

Practical learning and implementation:
- Created global exception filter.
- Implemented logging interceptor.
- Practised authentication and authorization concepts.
- Created permission and feature-flag examples.
- Added school and branch filtering logic in student service.
- Practised branch access validation.

**Note:** Full JWT authentication and end-to-end authorization are not yet integrated into the running application.

### Day 4 – Testing, Debugging and Backend Improvements

Topics covered:
- Unit testing
- Integration testing
- API testing
- Jest fundamentals
- Test cases and assertions
- Mocking dependencies
- Testing successful and failed responses
- Debugging in VS Code
- Environment variables
- Swagger documentation
- Webhooks
- Background jobs
- File uploads
- External API integration
- Git branches and pull requests

Implementation and practice:
- Added Swagger API documentation.
- Tested student endpoints using Swagger UI.
- Added request ID middleware.
- Practised external API integration.
- Created a basic background-job service structure.
- Practised webhook and file-upload concepts.
- Used Git and GitHub for version control.

**Note:** Advanced testing, webhook processing, scheduled background workers and file storage are learning/practice tasks and are not yet fully integrated.

## API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API availability |
| GET | `/api/v1/students` | Retrieve students with pagination |
| GET | `/api/v1/students/filter` | Filter students |
| GET | `/api/v1/students/:id` | Retrieve a student by ID |
| POST | `/api/v1/students` | Create a student |
| POST | `/api/v1/students/transaction` | Practice transaction endpoint |
| DELETE | `/api/v1/students/:id` | Delete a student |

## Swagger API Documentation

Swagger provides interactive API documentation.

After starting the application, open:

`http://localhost:3000/api-docs`

You can explore endpoints, provide request data and execute API requests directly through the Swagger interface.

## Project Setup

### 1. Clone the repository

```bash
git clone https://github.com/Sudhasri-ui/Caliberont-Tasks.git
```

### 2. Navigate to the project

```bash
cd Caliberont-Tasks/mini-school-api
```

### 3. Configure environment variables

Create a `.env` file with your own credentials:

```env
OBSERVE_APP_KEY=your_observe_app_key
OBSERVE_APP_SECRET=your_observe_app_secret
DATABASE_URL=your_database_connection_url
```

Never commit your actual `.env` file or credentials.

### 4. Install dependencies

```bash
npm install
```

### 5. Start the application

```bash
npm run start
```

The server runs at:

`http://localhost:3000`

## Learning Outcomes

Through this four-day schedule, I gained practical exposure to:

- Developing REST APIs using NestJS.
- Working with TypeScript and PostgreSQL.
- Connecting databases using TypeORM.
- Implementing CRUD operations and validation.
- Understanding authentication and authorization.
- Learning multi-tenant backend architecture.
- Handling exceptions and logging requests.
- Documenting and testing APIs using Swagger.
- Using Git and GitHub for source-code management.

## Repository

GitHub: https://github.com/Sudhasri-ui/Caliberont-Tasks

**Project:** Mini School Management API

**Learning Focus:** Backend Development | NestJS | TypeScript | PostgreSQL
