require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();
app.use(express.json()); 

app.use('/api', routes);

app.get('/', (req, res) => {
    res.status(200).json({ 
        message: "API de Gerenciamento de Biblioteca está rodando!",
        endpoints: ["/api/users", "/api/authors", "/api/books", "/api/loans"]
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    console.log(`Acesse: http://localhost:${PORT}`);
}
);