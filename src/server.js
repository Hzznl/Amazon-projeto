// Importando as dependências necessárias
import express from 'express';
import cors from 'cors';
import { scrapeAmazon } from './scraper.js';

// Inicializando o aplicativo Express
const app = express();
const PORT = process.env.PORT || 3000;

// Configurando middleware
app.use(cors());
app.use(express.json());
app.use(express.static('./frontend'));

// Rota principal para servir a página inicial
app.get('/', (req, res) => {
  res.sendFile('index.html', { root: './frontend' });
});

// Endpoint para a raspagem de dados
app.get('/api/scrape', async (req, res) => {
  try {
    const keyword = req.query.keyword;
    
    if (!keyword) {
      return res.status(400).json({ error: 'Palavra-chave é obrigatória' });
    }
    
    console.log(`Iniciando raspagem para a palavra-chave: ${keyword}`);
    const products = await scrapeAmazon(keyword);
    
    return res.json({ success: true, products });
  } catch (error) {
    console.error('Erro durante a raspagem:', error.message);
    return res.status(500).json({ error: 'Erro ao raspar dados da Amazon', message: error.message });
  }
});

// Iniciando o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});