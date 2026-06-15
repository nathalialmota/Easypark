<p align="center">
  <img src="./frontend/src/assets/logo.png" width="180" alt="Easy Park Logo">
</p>

<h1 align="center">Easy Park</h1>

<p align="center">
Gestão inteligente
</p>

---

# Sobre o Projeto

O Easy Park é um sistema inteligente de gerenciamento de estacionamentos desenvolvido como projeto acadêmico. Seu objetivo é proporcionar maior organização e eficiência no controle de vagas, clientes, veículos, tickets e pagamentos, por meio de uma interface intuitiva e de fácil utilização.

O sistema foi projetado para atender dois perfis de usuários: administrador e cliente. O administrador possui acesso às funcionalidades de gerenciamento e monitoramento do estacionamento, enquanto o cliente pode cadastrar seus veículos, utilizar as vagas disponíveis e consultar seu histórico de utilização e pagamentos.

---

# Funcionalidades

## Área Administrativa

- Dashboard com indicadores do estacionamento;
- Controle de vagas em tempo real;
- Visualização de tickets ativos;
- Consulta de clientes cadastrados;
- Emissão de relatórios gerenciais;
- Controle geral das operações do estacionamento.

## Área do Cliente

- Cadastro e autenticação de usuários;
- Cadastro de veículos;
- Seleção de veículo para utilização do estacionamento;
- Registro de entrada e saída;
- Consulta de histórico de utilização;
- Consulta de pagamentos;
- Pagamento via PIX e cartão.

---

# Tecnologias Utilizadas

## Frontend

- React
- Vite
- JavaScript
- Axios
- React Icons

## Backend

- Node.js
- Express.js
- Sequelize ORM

## Banco de Dados

- PostgreSQL

---

# Estrutura do Projeto

```text
easypark/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── routes/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

---

# Execução do Projeto

## Clonando o Repositório

```bash
git clone https://github.com/nathalialmota/Easypark.git
```

## Executando o Backend

```bash
cd backend
npm install
npm run dev
```

## Executando o Frontend

```bash
cd frontend
npm install
npm run dev
```

---

# Configuração das Variáveis de Ambiente

## Backend (.env)

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=easypark
DB_USER=postgres
DB_PASSWORD=sua_senha
PORT=3000
```

## Frontend (.env)

```env
VITE_API_URL=http://localhost:3000
```

---

# Funcionalidades Implementadas

- Sistema de autenticação de usuários;
- Controle de permissões entre administrador e cliente;
- Cadastro de clientes e veículos;
- Controle de vagas em tempo real;
- Registro de entradas e saídas;
- Geração de tickets;
- Histórico de utilizações;
- Pagamentos via PIX e cartão;
- Dashboard administrativo;
- Relatórios gerenciais;
- Persistência de dados utilizando PostgreSQL.

---

# Considerações Finais

O desenvolvimento do Easy Park possibilitou a aplicação prática de conceitos relacionados ao desenvolvimento web full stack, integração entre frontend e backend, APIs REST, bancos de dados relacionais, controle de acesso e experiência do usuário, resultando em uma solução funcional para a gestão de estacionamentos.

---

# Desenvolvedoras

- Nathalia de Lima da Mota
- Natalia Gonçalves Melo