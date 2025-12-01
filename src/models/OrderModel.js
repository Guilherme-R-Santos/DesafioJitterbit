/**
 * Modelo para operações com a tabela Order
 */

const { query } = require('../config/database');

/**
 * Cria um novo pedido no banco de dados
 * @param {Object} orderData - Dados do pedido após transformação
 * @returns {Promise<Object>} Pedido criado
 */
const createOrder = async (orderData) => {
  const { orderId, value, creationDate } = orderData;
  
  const sql = `
    INSERT INTO "Order" ("orderId", "value", "creationDate")
    VALUES ($1, $2, $3)
    RETURNING *
  `;
  
  const result = await query(sql, [orderId, value, creationDate]);
  return result.rows[0];
};

/**
 * Busca um pedido por ID
 * @param {string} orderId - ID do pedido
 * @returns {Promise<Object|null>} Pedido encontrado ou null
 */
const getOrderById = async (orderId) => {
  const sql = `
    SELECT * FROM "Order"
    WHERE "orderId" = $1
  `;
  
  const result = await query(sql, [orderId]);
  return result.rows[0] || null;
};

/**
 * Lista todos os pedidos
 * @returns {Promise<Array>} Lista de pedidos
 */
const getAllOrders = async () => {
  const sql = `
    SELECT * FROM "Order"
    ORDER BY "creationDate" DESC
  `;
  
  const result = await query(sql);
  return result.rows;
};

/**
 * Atualiza um pedido existente
 * @param {string} orderId - ID do pedido
 * @param {Object} orderData - Novos dados do pedido
 * @returns {Promise<Object|null>} Pedido atualizado ou null
 */
const updateOrder = async (orderId, orderData) => {
  const { value, creationDate } = orderData;
  
  const sql = `
    UPDATE "Order"
    SET "value" = $1, "creationDate" = $2
    WHERE "orderId" = $3
    RETURNING *
  `;
  
  const result = await query(sql, [value, creationDate, orderId]);
  return result.rows[0] || null;
};

/**
 * Deleta um pedido do banco
 * @param {string} orderId - ID do pedido
 * @returns {Promise<boolean>} True se deletado com sucesso
 */
const deleteOrder = async (orderId) => {
  const sql = `
    DELETE FROM "Order"
    WHERE "orderId" = $1
  `;
  
  const result = await query(sql, [orderId]);
  return result.rowCount > 0;
};

module.exports = {
  createOrder,
  getOrderById,
  getAllOrders,
  updateOrder,
  deleteOrder,
};

