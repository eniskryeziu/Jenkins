const express = require('express');
const app = express();
const PORT = 3000;

app.get('/api/v1/users', (req, res) => {
  const user = 
    [
        {
            id: 1,
            name: "Enis Kryeziu",
            email: "enis@main.com",
            age: 24,
        },
    ];

  res.json(user);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});