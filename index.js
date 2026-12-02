require('dotenv').config({ path: ['.env.local', '.env'] });

const dns = require('node:dns');
const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/User');
const Project = require('./models/Project');
const Task = require('./models/Task');
const createCrudRouter = require('./routes/createCrudRouter');

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  const timer = new Date().toISOString();
  console.log(`${timer} ${req.method} ${req.url}`);
  next();
});

app.use(
  '/api/users',
  createCrudRouter({
    model: User,
    resourceName: 'user',
    pluralName: 'users',
    allowedFields: ['name', 'lastname', 'age', 'position', 'email']
  })
);

app.use(
  '/api/projects',
  createCrudRouter({
    model: Project,
    resourceName: 'project',
    pluralName: 'projects',
    allowedFields: ['title', 'description', 'status', 'budget', 'deadline', 'owner'],
    populateFields: ['owner']
  })
);

app.use(
  '/api/tasks',
  createCrudRouter({
    model: Task,
    resourceName: 'task',
    pluralName: 'tasks',
    allowedFields: ['title', 'description', 'status', 'priority', 'dueDate', 'project', 'assignee'],
    populateFields: ['project', 'assignee']
  })
);

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: 'Invalid JSON payload' });
  }
  return next(err);
});

async function startServer() {
  const mongoUrl = process.env.MONGO_URL;
  if (!mongoUrl) {
    throw new Error('MONGO_URL is not set. Configure it in .env.local or .env.');
  }

  dns.setServers(['8.8.8.8', '1.1.1.1']);
  await mongoose.connect(mongoUrl);
  console.log('Connected to MongoDB');

  const port = process.env.PORT || 3000;
  return app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
  });
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error('Failed to start server:', error.message);
    process.exitCode = 1;
  });
}

module.exports = { app, startServer };
