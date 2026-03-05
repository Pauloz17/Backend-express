const express = require('express');
const app = express();
const port = 3000;

// Import routes
const userRoutes = require('./routes/users.routes');
const taskRoutes = require('./routes/tasks.routes');

app.use(express.json());

// Use routes
app.use('/users', userRoutes);
app.use('/tasks', taskRoutes);

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});