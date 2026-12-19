# LearnHub — MERN Stack Final Project

Repository: `https://github.com/mianasadalii/Learn_Hub.git`

## Branches

| Branch | Contents | Best For |
| --- | --- | --- |
| `main` | Both `project-1/` and `project-2/` folders | Submission link showing full project |
| `project1` | **Project 1** at root (`backend/`, `frontend/`, `railway.json`) | One-click Railway deploy for Q1 |
| `project2` | **Project 2** at root (`backend/`, `frontend/`, `railway.json`) | One-click Railway deploy for Q2 |

## Railway.com One-Click Deployment (2 Services from 1 Repo)

Both projects run as a **single full-stack service** on Railway (Express builds and serves the React `frontend/dist` app + `/api` routes from the same URL — zero CORS setup needed!).

### Deploy Service 1 — Project 1 (`project1` branch)
1. In Railway Dashboard, click **+ New** → **GitHub Repo** → select `mianasadalii/Learn_Hub`.
2. Open the service **Settings** → **Source** → set **Branch** to `project1`.
3. Open **Variables** and add:
   - `MONGO_URI` = your MongoDB Atlas URI with `/learnhub_q1?retryWrites=true&w=majority`
4. Railway auto-builds (`npm run build`) and starts (`npm start`).
5. Under **Settings** → **Networking**, click **Generate Domain** to get your live URL!

### Deploy Service 2 — Project 2 (`project2` branch)
1. Click **+ New** → **GitHub Repo** → select `mianasadalii/Learn_Hub` again.
2. Open the service **Settings** → **Source** → set **Branch** to `project2`.
3. Open **Variables** and add:
   - `MONGO_URI` = your MongoDB Atlas URI with `/learnhub_q2?retryWrites=true&w=majority`
   - `JWT_SECRET` = a strong random secret string
4. Railway auto-builds and starts using `railway.json`.
5. Under **Settings** → **Networking**, click **Generate Domain** to get your live URL!

> **Tip:** Both `GET /courses` (Postman) and `GET /api/courses` (production frontend) work seamlessly. Browser refreshes on `/courses`, `/login`, `/student`, `/instructor`, and `/admin` always load the React app cleanly.

## Demo Accounts for Project 2 (after `npm run seed`)
Password for all: `password123`
- **Admin:** `admin@learnhub.com`
- **Instructor:** `instructor@learnhub.com`
- **Student:** `student@learnhub.com`
