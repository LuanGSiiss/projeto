const express = require('express');
const { Pool } = require('pg');
const path = require('path');

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Configuração da conexão com o banco utilizando variáveis de ambiente do PostgreSQL
const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_NAME || 'estoque_db',
    port: 5432,
    connectionTimeoutMillis: 5000
});

// Função para testar a conexão e criar a tabela automaticamente
function inicializarBanco() {
    console.log('Tentando conectar ao banco de dados PostgreSQL...');
    
    pool.query('SELECT NOW()', (err, res) => {
        if (err) {
            console.error('Erro ao conectar ao banco. Nova tentativa em 5 segundos...', err.message);
            setTimeout(inicializarBanco, 5000);
        } else {
            console.log('Conectado ao banco de dados PostgreSQL com sucesso!');
            criarTabela();
        }
    });
}

// Cria a tabela de produtos caso ela não exista
function criarTabela() {
    const query = `
        CREATE TABLE IF NOT EXISTS produtos (
            id SERIAL PRIMARY KEY,
            nome VARCHAR(255) NOT NULL,
            quantidade INT NOT NULL,
            preco DECIMAL(10,2) NOT NULL
        );
    `;
    pool.query(query, (err) => {
        if (err) console.error('Erro ao criar tabela:', err);
        else console.log('Tabela "produtos" verificada/criada com sucesso.');
    });
}

inicializarBanco();

// ROTA 1: Cadastrar Produto (CREATE)
app.post('/api/produtos', async (req, res) => {
    const { nome, quantidade, preco } = req.body;
    const query = 'INSERT INTO produtos (nome, quantidade, preco) VALUES ($1, $2, $3) RETURNING id';
    
    try {
        const result = await pool.query(query, [nome, quantidade, preco]);
        res.status(201).json({ message: 'Produto cadastrado com sucesso!', id: result.rows[0].id });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Erro ao cadastrar produto.' });
    }
});

// ROTA 2: Consultar Produtos (READ)
app.get('/api/produtos', async (req, res) => {
    const query = 'SELECT * FROM produtos ORDER BY id ASC';
    
    try {
        const result = await pool.query(query);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Erro ao buscar produtos.' });
    }
});

app.listen(port, () => {
    console.log(`Aplicação rodando em http://localhost:${port}`);
});