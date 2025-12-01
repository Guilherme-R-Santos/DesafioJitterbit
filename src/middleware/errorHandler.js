/**
 * Middleware para tratamento centralizado de erros
 */

/**
 * Middleware de tratamento de erros
 * @param {Error} err - Objeto de erro
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @param {Function} next - Next middleware
 */
const errorHandler = (err, req, res, next) => {
  // Log do erro
  console.error('Erro capturado:', {
    message: err.message,
    stack: err.stack,
    statusCode: err.statusCode,
    url: req.url,
    method: req.method,
  });

  // Status code do erro ou 500 por padrão
  const statusCode = err.statusCode || 500;

  // Mensagem de erro
  const message = err.message || 'Erro interno do servidor';

  // Resposta de erro
  res.status(statusCode).json({
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

/**
 * Middleware para capturar erros de rotas não encontradas
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @param {Function} next - Next middleware
 */
const notFoundHandler = (req, res, next) => {
  const error = new Error(`Rota não encontrada: ${req.method} ${req.url}`);
  error.statusCode = 404;
  next(error);
};

module.exports = {
  errorHandler,
  notFoundHandler,
};

