/**
 * Aplicação principal - API de Gerenciamento de Pedidos
 * Node.js + Express + PostgreSQL
 */

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { testConnection } = require('./config/database');
const orderRoutes = require('./routes/orderRoutes');
const authRoutes = require('./routes/authRoutes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

// Cria a aplicação Express
const app = express();

// Middleware global
app.use(cors()); // Permite CORS
app.use(express.json()); // Parse JSON no body
app.use(express.urlencoded({ extended: true })); // Parse URL encoded

// Health check endpoint
app.get('/health', async (req, res) => {
  const dbConnected = await testConnection();
  
  res.status(dbConnected ? 200 : 503).json({
    status: dbConnected ? 'OK' : 'ERROR',
    database: dbConnected ? 'Connected' : 'Disconnected',
    timestamp: new Date().toISOString(),
  });
});

// Rotas
app.use('/', authRoutes); // Rotas de autenticação
app.use('/', orderRoutes); // Rotas de pedidos

// Middleware de tratamento de erros
app.use(notFoundHandler); // Rota não encontrada
app.use(errorHandler); // Tratamento de erros

// Porta do servidor
const PORT = process.env.PORT || 3000;

// Inicia o servidor
const startServer = async () => {
  try {
    // Testa a conexão com o banco
    const dbConnected = await testConnection();
    
    if (!dbConnected) {
      console.error('❌ Não foi possível conectar ao banco de dados');
      console.log('⏳ Aguardando conexão com o banco...');
      
      // Tenta reconectar a cada 5 segundos
      const retryInterval = setInterval(async () => {
        const connected = await testConnection();
        if (connected) {
          clearInterval(retryInterval);
          startServer();
        }
      }, 5000);
      
      return;
    }

    // Inicia o servidor HTTP
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
      console.log(`📝 Health check: http://localhost:${PORT}/health`);
      console.log(`🔐 Login: http://localhost:${PORT}/auth/login`);
      console.log(`📦 API de Pedidos: http://localhost:${PORT}/order`);
    });
  } catch (error) {
    console.error('❌ Erro ao iniciar o servidor:', error);
    process.exit(1);
  }
};

// Inicia a aplicação
startServer();

module.exports = app;

