# Node.js Backend — AWS EC2 Deployment

Simple Express.js REST API backend.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Server status |
| GET | `/api/health` | Health check |
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a task |
| GET | `/api/info` | Server info |

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

## Production (EC2)

```bash
npm install
npm start
```
