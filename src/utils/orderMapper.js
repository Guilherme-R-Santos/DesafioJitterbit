/**
 * Utilitário para transformação (mapping) dos dados de entrada
 * Converte o formato de entrada para o formato do banco de dados
 */

/**
 * Transforma o JSON de entrada para o formato do banco de dados
 * @param {Object} inputData - Dados de entrada no formato da API
 * @returns {Object} Dados transformados para o formato do banco
 */
const mapInputToDatabase = (inputData) => {
  const {
    numeroPedido,
    valorTotal,
    dataCriacao,
    items
  } = inputData;

  // Transforma os dados do pedido
  const orderData = {
    orderId: numeroPedido,
    value: valorTotal,
    creationDate: new Date(dataCriacao).toISOString(),
  };

  // Transforma os itens
  const mappedItems = items.map(item => ({
    productId: parseInt(item.idItem, 10),
    quantity: item.quantidadeItem,
    price: item.valorItem,
  }));

  return {
    order: orderData,
    items: mappedItems,
  };
};

/**
 * Transforma os dados do banco para o formato de saída da API
 * @param {Object} orderData - Dados do pedido do banco
 * @param {Array} itemsData - Dados dos itens do banco
 * @returns {Object} Dados no formato de saída da API
 */
const mapDatabaseToOutput = (orderData, itemsData) => {
  return {
    numeroPedido: orderData.orderId,
    valorTotal: parseFloat(orderData.value),
    dataCriacao: orderData.creationDate,
    items: itemsData.map(item => ({
      idItem: item.productId.toString(),
      quantidadeItem: item.quantity,
      valorItem: parseFloat(item.price),
    })),
  };
};

module.exports = {
  mapInputToDatabase,
  mapDatabaseToOutput,
};

