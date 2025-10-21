const express = require('express');

// criou a aplicação express (backend)
const app = express();

//definiu a porta do servidor (padrão 3000)
const port = 3000

//inicializa o servidor, padrão ter um sonsole.log para saber o link e a porta 
app.listen(port, () => {
    console.log (`Servidor rodando em http://localhost:${port}`);
});

app.get('/', (req,res) => {
    res.send('Olá, mundo!');
});