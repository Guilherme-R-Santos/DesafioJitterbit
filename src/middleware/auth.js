/**
 * Middleware de autenticação JWT
 */

const jwt = require('jsonwebtoken');

/**
 * Middleware para verificar o token JWT
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @param {Function} next - Next middleware
 */
const authenticateToken = (req, res, next) => {
  // Obtém o token do header Authorization
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  // Se não houver token, retorna erro 401
  if (!token) {
    return res.status(401).json({
      error: 'Token de autenticação não fornecido',
      message: 'É necessário fornecer um token JWT no header Authorization',
    });
  }

  // Verifica o token
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({
        error: 'Token inválido ou expirado',
        message: err.message,
      });
    }

    // Adiciona os dados do usuário ao request
    req.user = user;
    next();
  });
};

/**
 * Gera um token JWT para um usuário
 * @param {Object} user - Dados do usuário
 * @returns {string} Token JWT
 */
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
  );
};

module.exports = {
  authenticateToken,
  generateToken,
};

