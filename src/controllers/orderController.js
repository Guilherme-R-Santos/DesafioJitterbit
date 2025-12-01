/**
 * Controller para gerenciamento de pedidos
 */

const orderService = require('../services/orderService');

/**
 * Cria um novo pedido
 * POST /order
 */
const createOrder = async (req, res, next) => {
  try {
    const orderData = req.body;
    const createdOrder = await orderService.createOrder(orderData);
    
    res.status(201).json({
      message: 'Pedido criado com sucesso',
      data: createdOrder,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Busca um pedido por ID
 * GET /order/:orderId
 */
const getOrderById = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const order = await orderService.getOrderById(orderId);
    
    res.status(200).json({
      message: 'Pedido encontrado',
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Lista todos os pedidos
 * GET /orders/list
 */
const getAllOrders = async (req, res, next) => {
  try {
    const orders = await orderService.getAllOrders();
    
    res.status(200).json({
      message: 'Pedidos listados com sucesso',
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Atualiza um pedido
 * PUT /order/:orderId
 */
const updateOrder = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const orderData = req.body;
    const updatedOrder = await orderService.updateOrder(orderId, orderData);
    
    res.status(200).json({
      message: 'Pedido atualizado com sucesso',
      data: updatedOrder,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Deleta um pedido
 * DELETE /order/:orderId
 */
const deleteOrder = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    await orderService.deleteOrder(orderId);
    
    res.status(200).json({
      message: 'Pedido deletado com sucesso',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getOrderById,
  getAllOrders,
  updateOrder,
  deleteOrder,
};

