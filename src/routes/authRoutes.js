/**
 * Rotas de autenticação (para gerar tokens JWT)
 * Esta é uma rota auxiliar para facilitar os testes
 */

const express = require('express');
const router = express.Router();
const { generateToken } = require('../middleware/auth');

/**
 * @route   POST /auth/login
 * @desc    Gera um token JWT para testes
 * @access  Public
 * 
 * Body exemplo:
 * {
 *   "username": "teste",
 *   "password": "teste"
 * }
 */
router.post('/auth/login', (req, res) => {
  const { username, password } = req.body;

  // Para fins de demonstração, aceita qualquer usuário/senha
  // Em produção, aqui deveria verificar contra um banco de dados
  if (!username || !password) {
    return res.status(400).json({
      error: 'Username e password são obrigatórios',
    });
  }

  // Gera o token
  const token = generateToken({ id: 1, username });

  res.status(200).json({
    message: 'Login realizado com sucesso',
    token,
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  });
});

module.exports = router;

