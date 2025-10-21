const express = require('express');
const cors = require('cors'); 

const app = express();

// --- Middleware (Configuração) ---

// 1. Habilita o CORS para permitir requisições de diferentes origens (necessário em desenvolvimento)
app.use(cors()); 

// 2. Habilita o Express a processar corpos de requisição JSON
app.use(express.json());

// --- Configuração da Porta ---

const port = 3000;

// --- Rotas da API ---

// Rota 1: GET de teste
// Usada para verificar se o servidor está no ar
app.get('/status', (req, res) => {
  res.status(200).send('Olá, mundo! Servidor Express está funcionando.');
});

// Rota 2: POST para receber o status do Bluetooth
// Recebe um objeto JSON no corpo da requisição, ex: { "bluetooth": true }
app.post('/status', (req, res) => {
  // Desestruturação para pegar a propriedade 'bluetooth' do corpo da requisição
  const { bluetooth } = req.body;
  
  // Loga o status recebido no console do servidor
  console.log('Status do Bluetooth recebido:', bluetooth);
  
  // Envia uma resposta JSON de sucesso
  res.status(200).json({ 
    mensagem: 'Status do Bluetooth recebido com sucesso!',
    recebido: bluetooth 
  });
});


// --- Inicialização do Servidor ---

app.listen(port, () => {
  // CORREÇÃO: O acento grave (`) no final foi corrigido para fechar o template literal
  console.log(`Servidor rodando em http://localhost:${port}`);
});