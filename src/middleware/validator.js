/**
 * Middleware para validação de dados de entrada
 */

/**
 * Valida os dados de criação/atualização de pedido
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @param {Function} next - Next middleware
 */
const validateOrder = (req, res, next) => {
  const { numeroPedido, valorTotal, dataCriacao, items } = req.body;

  const errors = [];

  // Validação do número do pedido
  if (!numeroPedido || typeof numeroPedido !== 'string' || numeroPedido.trim() === '') {
    errors.push('numeroPedido é obrigatório e deve ser uma string não vazia');
  }

  // Validação do valor total
  if (valorTotal === undefined || valorTotal === null) {
    errors.push('valorTotal é obrigatório');
  } else if (typeof valorTotal !== 'number' || valorTotal < 0) {
    errors.push('valorTotal deve ser um número positivo');
  }

  // Validação da data de criação
  if (!dataCriacao) {
    errors.push('dataCriacao é obrigatória');
  } else {
    const date = new Date(dataCriacao);
    if (isNaN(date.getTime())) {
      errors.push('dataCriacao deve ser uma data válida');
    }
  }

  // Validação dos itens
  if (!items || !Array.isArray(items) || items.length === 0) {
    errors.push('items é obrigatório e deve ser um array não vazio');
  } else {
    items.forEach((item, index) => {
      if (!item.idItem) {
        errors.push(`items[${index}].idItem é obrigatório`);
      }
      if (item.quantidadeItem === undefined || item.quantidadeItem === null) {
        errors.push(`items[${index}].quantidadeItem é obrigatório`);
      } else if (typeof item.quantidadeItem !== 'number' || item.quantidadeItem <= 0) {
        errors.push(`items[${index}].quantidadeItem deve ser um número positivo`);
      }
      if (item.valorItem === undefined || item.valorItem === null) {
        errors.push(`items[${index}].valorItem é obrigatório`);
      } else if (typeof item.valorItem !== 'number' || item.valorItem < 0) {
        errors.push(`items[${index}].valorItem deve ser um número não negativo`);
      }
    });
  }

  // Se houver erros, retorna 400
  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Dados de entrada inválidos',
      details: errors,
    });
  }

  next();
};

module.exports = {
  validateOrder,
};

