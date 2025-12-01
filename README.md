# API de Gerenciamento de Pedidos

API completa para gerenciamento de pedidos desenvolvida em Node.js com Express, PostgreSQL e Docker.

## 📋 Características

- ✅ CRUD completo de pedidos
- ✅ Transformação automática de dados (mapping)
- ✅ Autenticação JWT
- ✅ Validação de dados de entrada
- ✅ Tratamento robusto de erros
- ✅ Docker + Docker Compose
- ✅ Código organizado e bem comentado
- ✅ Status HTTP adequados

## 🛠 Tecnologias

- **Node.js** 18
- **Express** 4.18
- **PostgreSQL** 15
- **Docker** & **Docker Compose**
- **JWT** para autenticação

## 📁 Estrutura do Projeto

```
TesteJitterbit/
├── src/
│   ├── config/
│   │   └── database.js          # Configuração do banco de dados
│   ├── controllers/
│   │   └── orderController.js   # Controllers dos endpoints
│   ├── middleware/
│   │   ├── auth.js              # Middleware de autenticação JWT
│   │   ├── errorHandler.js      # Tratamento de erros
│   │   └── validator.js         # Validação de dados
│   ├── models/
│   │   ├── OrderModel.js        # Modelo da tabela Order
│   │   └── ItemModel.js         # Modelo da tabela Items
│   ├── routes/
│   │   ├── authRoutes.js        # Rotas de autenticação
│   │   └── orderRoutes.js       # Rotas de pedidos
│   ├── services/
│   │   └── orderService.js      # Lógica de negócio
│   ├── utils/
│   │   └── orderMapper.js       # Transformação de dados
│   └── app.js                   # Aplicação principal
├── scripts/
│   └── init.sql                 # Script de criação das tabelas
├── .dockerignore
├── .gitignore
├── docker-compose.yml
├── Dockerfile
├── package.json
└── README.md
```

## 🚀 Como Executar

### Pré-requisitos

- Docker e Docker Compose instalados
- Git (para clonar o repositório)

### Passo a Passo

1. **Clone o repositório** (ou navegue até a pasta do projeto)

2. **Crie o arquivo `.env`** (opcional, as variáveis já estão no docker-compose.yml):
   ```bash
   cp .env.example .env
   ```

3. **Inicie os containers**:
   ```bash
   docker-compose up -d
   ```

4. **Verifique se os containers estão rodando**:
   ```bash
   docker-compose ps
   ```

5. **Verifique os logs** (se necessário):
   ```bash
   docker-compose logs -f api
   ```

6. **Acesse a API**:
   - API: http://localhost:3000
   - Health Check: http://localhost:3000/health

### Parar os Containers

```bash
docker-compose down
```

Para remover também os volumes (dados do banco):
```bash
docker-compose down -v
```

## 🔐 Autenticação

A API utiliza autenticação JWT. Para usar os endpoints, você precisa:

1. **Obter um token JWT** fazendo login:
   ```bash
   POST http://localhost:3000/auth/login
   Content-Type: application/json
   
   {
     "username": "teste",
     "password": "teste"
   }
   ```

2. **Usar o token** nos headers das requisições:
   ```
   Authorization: Bearer <seu-token-aqui>
   ```

## 📡 Endpoints da API

### 1. Criar Pedido

**POST** `http://localhost:3000/order`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Body:**
```json
{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}
```

**Resposta (201 Created):**
```json
{
  "message": "Pedido criado com sucesso",
  "data": {
    "numeroPedido": "v10089015vdb-01",
    "valorTotal": 10000,
    "dataCriacao": "2023-07-19T12:24:11.529Z",
    "items": [
      {
        "idItem": "2434",
        "quantidadeItem": 1,
        "valorItem": 1000
      }
    ]
  }
}
```

### 2. Obter Pedido por ID

**GET** `http://localhost:3000/order/:orderId`

**Exemplo:**
```
GET http://localhost:3000/order/v10089016vdb
```

**Headers:**
```
Authorization: Bearer <token>
```

**Resposta (200 OK):**
```json
{
  "message": "Pedido encontrado",
  "data": {
    "numeroPedido": "v10089016vdb",
    "valorTotal": 10000,
    "dataCriacao": "2023-07-19T12:24:11.529Z",
    "items": [...]
  }
}
```

### 3. Listar Pedidos

**GET** `http://localhost:3000/orders/list`

**Headers:**
```
Authorization: Bearer <token>
```

**Resposta (200 OK):**
```json
{
  "message": "Pedidos listados com sucesso",
  "count": 2,
  "data": [
    {
      "numeroPedido": "v10089016vdb",
      "valorTotal": 10000,
      "dataCriacao": "2023-07-19T12:24:11.529Z",
      "items": [...]
    },
    ...
  ]
}
```

### 4. Atualizar Pedido

**PUT** `http://localhost:3000/order/:orderId`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Body:** (mesmo formato do POST)

**Resposta (200 OK):**
```json
{
  "message": "Pedido atualizado com sucesso",
  "data": {...}
}
```

### 5. Deletar Pedido

**DELETE** `http://localhost:3000/order/:orderId`

**Headers:**
```
Authorization: Bearer <token>
```

**Resposta (200 OK):**
```json
{
  "message": "Pedido deletado com sucesso"
}
```

## 🔄 Transformação de Dados

A API realiza automaticamente a transformação dos dados:

**Entrada (API):**
```json
{
  "numeroPedido": "v10089016vdb",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}
```

**Banco de Dados:**
```json
{
  "orderId": "v10089016vdb",
  "value": 10000,
  "creationDate": "2023-07-19T12:24:11.529Z",
  "items": [
    {
      "productId": 2434,
      "quantity": 1,
      "price": 1000
    }
  ]
}
```

## 🗄 Estrutura do Banco de Dados

### Tabela `Order`
- `orderId` (VARCHAR, PK)
- `value` (DECIMAL)
- `creationDate` (TIMESTAMP)

### Tabela `Items`
- `orderId` (VARCHAR, FK)
- `productId` (INTEGER)
- `quantity` (INTEGER)
- `price` (DECIMAL)
- Primary Key: (`orderId`, `productId`)

## 📝 Exemplos de Requisições

### Usando cURL

**1. Obter Token:**
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"teste","password":"teste"}'
```

**2. Criar Pedido:**
```bash
curl -X POST http://localhost:3000/order \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -d '{
    "numeroPedido": "v10089015vdb-01",
    "valorTotal": 10000,
    "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
    "items": [
      {
        "idItem": "2434",
        "quantidadeItem": 1,
        "valorItem": 1000
      }
    ]
  }'
```

**3. Listar Pedidos:**
```bash
curl -X GET http://localhost:3000/orders/list \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

**4. Buscar Pedido:**
```bash
curl -X GET http://localhost:3000/order/v10089015vdb-01 \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

**5. Atualizar Pedido:**
```bash
curl -X PUT http://localhost:3000/order/v10089015vdb-01 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -d '{
    "numeroPedido": "v10089015vdb-01",
    "valorTotal": 15000,
    "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
    "items": [
      {
        "idItem": "2434",
        "quantidadeItem": 2,
        "valorItem": 1500
      }
    ]
  }'
```

**6. Deletar Pedido:**
```bash
curl -X DELETE http://localhost:3000/order/v10089015vdb-01 \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

### Usando Postman/Insomnia

1. Importe as rotas ou configure manualmente
2. Configure o token JWT no header `Authorization: Bearer <token>`
3. Use os exemplos de body acima

## ⚠️ Tratamento de Erros

A API retorna erros padronizados:

- **400 Bad Request**: Dados inválidos
- **401 Unauthorized**: Token não fornecido
- **403 Forbidden**: Token inválido ou expirado
- **404 Not Found**: Pedido não encontrado
- **409 Conflict**: Pedido já existe
- **500 Internal Server Error**: Erro interno do servidor

**Exemplo de resposta de erro:**
```json
{
  "error": "Pedido não encontrado"
}
```

## 🔧 Variáveis de Ambiente

As variáveis podem ser configuradas no arquivo `.env` ou no `docker-compose.yml`:

- `PORT`: Porta da API (padrão: 3000)
- `DB_HOST`: Host do banco (padrão: postgres)
- `DB_PORT`: Porta do banco (padrão: 5432)
- `DB_NAME`: Nome do banco (padrão: orderdb)
- `DB_USER`: Usuário do banco (padrão: postgres)
- `DB_PASSWORD`: Senha do banco (padrão: postgres)
- `JWT_SECRET`: Chave secreta do JWT
- `JWT_EXPIRES_IN`: Tempo de expiração do token (padrão: 24h)

## 🧪 Testes

Para testar a API, você pode usar:

- **cURL** (exemplos acima)
- **Postman**
- **Insomnia**
- **Thunder Client** (VS Code)
- **httpie**

## 📦 Desenvolvimento Local (sem Docker)

Se preferir rodar localmente:

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Configure o PostgreSQL** localmente

3. **Crie o arquivo `.env`** com as configurações

4. **Execute as migrations** (scripts/init.sql)

5. **Inicie a aplicação:**
   ```bash
   npm start
   # ou para desenvolvimento com nodemon:
   npm run dev
   ```

## 📄 Licença

Este projeto foi desenvolvido como teste técnico.

## 👨‍💻 Autor

Desenvolvido por Guilherme Santos.

---

**Desenvolvido usando Node.js, Express e PostgreSQL**

