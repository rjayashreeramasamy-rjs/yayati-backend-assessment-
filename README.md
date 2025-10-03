# Yayati Backend Developer Assessments

This repository contains two backend development assessments completed as part of the Yayati Backend Developer position.

It includes:

- **Assessment 1:** Task Management System
- **Assessment 2:** Social Media Aggregator

---

## Assessment 1 - Task Management System

**Project Name:** Task Management System

**Description:** A backend system for managing tasks for up to 100,000 users and 1,000,000 tasks. Users can register, log in, create tasks, update task status, filter tasks, and access analytics for user activity.

### Setup Instructions

```bash
cd Backend-Tasks-1
npm install
npm run dev
```

### API Endpoints

**Users**

- `POST /api/users/register` – Register a new user
- `POST /api/users/login` – Login user

**Tasks**

- `POST /api/tasks` – Create a new task
- `GET /api/tasks` – Get all tasks (supports pagination & filters)
- `PUT /api/tasks/:id` – Update a task
- `DELETE /api/tasks/:id` – Delete a task

**Analytics**

- `GET /api/analytics/top-users` – Users with the most tasks
- `GET /api/analytics/task-stats` – Statistics on tasks by status, priority, and due date

### Performance Considerations

- Indexed `fields`: assigned_user_id, status, due_date
- Pagination `for` large task lists
- Caching `for` analytics endpoints
- Atomic updates `for` concurrent task modifications

---

## Assessment 2 - Social Media Aggregator

**Project Name:** Social Media Aggregator

**Description:** Aggregates and analyzes data from GitHub and Reddit using their public APIs. Provides insights such as top issues, top authors, and most upvoted posts.

### Setup Instructions

```bash
cd Backend-Tasks-2/backend-tasks-2
npm install
npm run dev
```

### API Endpoints

**GitHub APIs**

- `GET /api/github/top-issues` – Top 5 GitHub issues by comment count
- `GET /api/github/top-author` – Author with the most GitHub issues across all repos
- `GET /api/github/top-repo` – Repository with the most open issues

**Reddit APIs**

- `GET /api/reddit/top-posts` – Top 5 Reddit posts by upvotes
- `GET /api/reddit/top-author` – Reddit author with highest total upvotes across posts

### Notes

Use `.env` to store GitHub and Reddit API keys:

```env
PORT=3000
GITHUB_TOKEN=ghp_xxx
DATABASE_URL=mysql://user:password@localhost:3306/aggregator
DB_SYNC=true
```

---

## Environment Variables

**Assessment 1 Example** (`Backend-Tasks-1/.env.example`)

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskdb
JWT_SECRET=supersecretkey123!@
```

**Assessment 2 Example** (`Backend-Tasks-2/backend-tasks-2/.env.example`)

```env
PORT=3000
GITHUB_TOKEN=ghp_xxx
DATABASE_URL=mysql://user:password@localhost:3306/aggregator
DB_SYNC=true
```

---

## Author

Developed by **Jayashree R** as part of the Yayati Backend Developer Assessment.