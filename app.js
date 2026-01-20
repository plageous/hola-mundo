import express from 'express';

// express app instance
const app = express();

// local port
const PORT = 3000;

// root path
app.get('/', (req, res) => {
    res.send('Hola, Mundo!');
});

// start server, and listen
app.listen(PORT, () => {
    console.log(`Server is running at
        http://localhost:${PORT}`);
});