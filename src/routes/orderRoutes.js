/**
 * Rotas para gerenciamento de pedidos
 */

const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { authenticateToken } = require('../middleware/auth');
const { validateOrder } = require('../middleware/validator');

/**
 * @route   POST /order
 * @desc    Cria um novo pedido
 * @access  Private (requer autenticação JWT)
 */
router.post('/order', authenticateToken, validateOrder, orderController.createOrder);

/**
 * @route   GET /order/:orderId
 * @desc    Busca um pedido por ID
 * @access  Private (requer autenticação JWT)
 */
router.get('/order/:orderId', authenticateToken, orderController.getOrderById);

/**
 * @route   GET /orders/list
 * @desc    Lista todos os pedidos
 * @access  Private (requer autenticação JWT)
 */
router.get('/orders/list', authenticateToken, orderController.getAllOrders);

/**
 * @route   PUT /order/:orderId
 * @desc    Atualiza um pedido
 * @access  Private (requer autenticação JWT)
 */
router.put('/order/:orderId', authenticateToken, validateOrder, orderController.updateOrder);

/**
 * @route   DELETE /order/:orderId
 * @desc    Deleta um pedido
 * @access  Private (requer autenticação JWT)
 */
router.delete('/order/:orderId', authenticateToken, orderController.deleteOrder);

module.exports = router;

