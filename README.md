# Mini School API

A backend REST API built using **NestJS, TypeScript, TypeORM and PostgreSQL** to manage student information.

## Features

- Retrieve all students.
- Retrieve a student using their ID.
- Add new student records.
- Filter students based on class.
- Store student information in PostgreSQL.
- Handle errors for students that do not exist.

## Technologies Used

- Node.js
- NestJS
- TypeScript
- PostgreSQL (Neon)
- TypeORM
- REST API

## Project Structure

```text
src/
├── students/
│   ├── entities/
│   │   └── student.entity.ts
│   ├── students.controller.ts
│   ├── students.service.ts
│   └── students.module.ts
├── app.module.ts
└── main.ts
```

## Installation

```bash
npm install
```

## Environment Configuration

Create a `.env` file and configure your PostgreSQL database connection.

Never commit your database credentials to GitHub.

## Run the Application

```bash
npm run start:dev
```

Server:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get student by ID |
| GET | `/students/filter?class=5` | Filter by class |
| POST | `/students` | Add a student |

## Example POST Request

```json
{
  "name": "Ravi",
  "age": 16,
  "className": "10"
}
```

## Database

Student records are stored in PostgreSQL using TypeORM.

## Error Handling

Returns HTTP 404 when a requested student ID does not exist.

## GitHub

[Caliberont-Tasks](https://github.com/Sudhasri-ui/Caliberont-Tasks)
