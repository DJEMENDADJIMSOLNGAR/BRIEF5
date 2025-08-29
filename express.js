const express = require('express');
const app = express();

// Middleware pour lire les données JSON envoyées par le client
app.use(express.json());

// Stockage des tâches en mémoire
let tasks = [];

// Route GET /tasks : renvoie toutes les tâches
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// Route POST /tasks : ajoute une nouvelle tâche
app.post('/tasks', (req, res) => {
  const task = req.body;
  tasks.push(task);
  res.status(201).json({ message: 'Tâche ajoutée', task });
});

// Lancement du serveur
app.listen(3000, () => {
  console.log('Serveur lancé sur http://localhost:3000');
});
