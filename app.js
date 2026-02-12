const express = require('express');
const app = express();

app.get('/derin', (req, res) => {
  res.send('Hello CI/CD World 🚀');
});

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
