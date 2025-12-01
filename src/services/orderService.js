/**
 * Serviço de lógica de negócio para pedidos
 */

const OrderModel = require('../models/OrderModel');
const ItemModel = require('../models/ItemModel');
const { mapInputToDatabase, mapDatabaseToOutput } = require('../utils/orderMapper');

/**
 * Cria um novo pedido com seus itens
 * @param {Object} inputData - Dados de entrada
 * @returns {Promise<Object>} Pedido criado
 */
const createOrder = async (inputData) => {
  // Transforma os dados de entrada para o formato do banco
  const { order, items } = mapInputToDatabase(inputData);

  // Verifica se o pedido já existe
  const existingOrder = await OrderModel.getOrderById(order.orderId);
  if (existingOrder) {
    const error = new Error('Pedido já existe');
    error.statusCode = 409;
    throw error;
  }

  // Cria o pedido
  const createdOrder = await OrderModel.createOrder(order);

  // Cria os itens do pedido
  await ItemModel.createItems(order.orderId, items);

  // Busca os itens criados para retornar
  const createdItems = await ItemModel.getItemsByOrderId(order.orderId);

  // Transforma para o formato de saída
  return mapDatabaseToOutput(createdOrder, createdItems);
};

/**
 * Busca um pedido por ID com seus itens
 * @param {string} orderId - ID do pedido
 * @returns {Promise<Object>} Pedido encontrado
 */
const getOrderById = async (orderId) => {
  const order = await OrderModel.getOrderById(orderId);
  
  if (!order) {
    const error = new Error('Pedido não encontrado');
    error.statusCode = 404;
    throw error;
  }

  // Busca os itens do pedido
  const items = await ItemModel.getItemsByOrderId(orderId);

  // Transforma para o formato de saída
  return mapDatabaseToOutput(order, items);
};

/**
 * Lista todos os pedidos com seus itens
 * @returns {Promise<Array>} Lista de pedidos
 */
const getAllOrders = async () => {
  const orders = await OrderModel.getAllOrders();
  
  // Para cada pedido, busca seus itens
  const ordersWithItems = await Promise.all(
    orders.map(async (order) => {
      const items = await ItemModel.getItemsByOrderId(order.orderId);
      return mapDatabaseToOutput(order, items);
    })
  );

  return ordersWithItems;
};

/**
 * Atualiza um pedido e seus itens
 * @param {string} orderId - ID do pedido
 * @param {Object} inputData - Novos dados
 * @returns {Promise<Object>} Pedido atualizado
 */
const updateOrder = async (orderId, inputData) => {
  // Verifica se o pedido existe
  const existingOrder = await OrderModel.getOrderById(orderId);
  if (!existingOrder) {
    const error = new Error('Pedido não encontrado');
    error.statusCode = 404;
    throw error;
  }

  // Transforma os dados de entrada
  const { order, items } = mapInputToDatabase(inputData);

  let updatedOrder;

  // Se o orderId mudou, precisa criar um novo pedido e deletar o antigo
  if (order.orderId !== orderId) {
    // Verifica se o novo orderId já existe
    const orderExists = await OrderModel.getOrderById(order.orderId);
    if (orderExists) {
      const error = new Error('Novo ID de pedido já existe');
      error.statusCode = 409;
      throw error;
    }

    // Cria o novo pedido
    updatedOrder = await OrderModel.createOrder(order);
    
    // Cria os itens com o novo orderId
    await ItemModel.createItems(order.orderId, items);
    
    // Deleta o pedido antigo (os itens antigos são deletados por CASCADE)
    await OrderModel.deleteOrder(orderId);
  } else {
    // Atualiza o pedido existente
    updatedOrder = await OrderModel.updateOrder(orderId, order);
    
    // Atualiza os itens
    await ItemModel.updateItems(orderId, items);
  }

  // Busca os itens atualizados
  const updatedItems = await ItemModel.getItemsByOrderId(order.orderId);

  // Transforma para o formato de saída
  return mapDatabaseToOutput(updatedOrder, updatedItems);
};

/**
 * Deleta um pedido (os itens são deletados automaticamente por CASCADE)
 * @param {string} orderId - ID do pedido
 * @returns {Promise<boolean>} True se deletado com sucesso
 */
const deleteOrder = async (orderId) => {
  const order = await OrderModel.getOrderById(orderId);
  
  if (!order) {
    const error = new Error('Pedido não encontrado');
    error.statusCode = 404;
    throw error;
  }

  const deleted = await OrderModel.deleteOrder(orderId);
  return deleted;
};

module.exports = {
  createOrder,
  getOrderById,
  getAllOrders,
  updateOrder,
  deleteOrder,
};

