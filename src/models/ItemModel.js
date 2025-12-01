/**
 * Modelo para operações com a tabela Items
 */

const { query } = require('../config/database');

/**
 * Cria itens de um pedido
 * @param {string} orderId - ID do pedido
 * @param {Array} items - Array de itens
 * @returns {Promise<Array>} Itens criados
 */
const createItems = async (orderId, items) => {
  const createdItems = [];
  
  for (const item of items) {
    const { productId, quantity, price } = item;
    
    const sql = `
      INSERT INTO "Items" ("orderId", "productId", "quantity", "price")
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    
    const result = await query(sql, [orderId, productId, quantity, price]);
    createdItems.push(result.rows[0]);
  }
  
  return createdItems;
};

/**
 * Busca todos os itens de um pedido
 * @param {string} orderId - ID do pedido
 * @returns {Promise<Array>} Lista de itens
 */
const getItemsByOrderId = async (orderId) => {
  const sql = `
    SELECT * FROM "Items"
    WHERE "orderId" = $1
    ORDER BY "productId"
  `;
  
  const result = await query(sql, [orderId]);
  return result.rows;
};

/**
 * Deleta todos os itens de um pedido
 * @param {string} orderId - ID do pedido
 * @returns {Promise<boolean>} True se deletado com sucesso
 */
const deleteItemsByOrderId = async (orderId) => {
  const sql = `
    DELETE FROM "Items"
    WHERE "orderId" = $1
  `;
  
  const result = await query(sql, [orderId]);
  return result.rowCount > 0;
};

/**
 * Atualiza os itens de um pedido (deleta os antigos e cria novos)
 * @param {string} orderId - ID do pedido
 * @param {Array} items - Novos itens
 * @returns {Promise<Array>} Itens atualizados
 */
const updateItems = async (orderId, items) => {
  // Deleta itens antigos
  await deleteItemsByOrderId(orderId);
  
  // Cria novos itens
  return await createItems(orderId, items);
};

module.exports = {
  createItems,
  getItemsByOrderId,
  deleteItemsByOrderId,
  updateItems,
};

