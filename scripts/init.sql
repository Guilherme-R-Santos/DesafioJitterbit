-- Script de inicialização do banco de dados
-- Criação das tabelas Order e Items

-- Tabela Order
CREATE TABLE IF NOT EXISTS "Order" (
    "orderId" VARCHAR(255) PRIMARY KEY,
    "value" DECIMAL(10, 2) NOT NULL,
    "creationDate" TIMESTAMP NOT NULL
);

-- Tabela Items
CREATE TABLE IF NOT EXISTS "Items" (
    "orderId" VARCHAR(255) NOT NULL,
    "productId" INTEGER NOT NULL,
    "quantity" INTEGER NOT NULL,
    "price" DECIMAL(10, 2) NOT NULL,
    PRIMARY KEY ("orderId", "productId"),
    FOREIGN KEY ("orderId") REFERENCES "Order"("orderId") ON DELETE CASCADE
);

-- Índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_order_creation_date ON "Order"("creationDate");
CREATE INDEX IF NOT EXISTS idx_items_order_id ON "Items"("orderId");

