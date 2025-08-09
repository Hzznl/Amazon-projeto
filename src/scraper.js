// Importando as dependências necessárias
import axios from 'axios';
import { JSDOM } from 'jsdom';

/**
 * Função para raspar dados de produtos da Amazon com base em uma palavra-chave
 * @param {string} keyword - A palavra-chave para pesquisar na Amazon
 * @returns {Array} - Array de objetos contendo detalhes dos produtos
 */
export async function scrapeAmazon(keyword) {
  try {
    // Configurando o User-Agent para evitar bloqueios
    const headers = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
    };

    // Construindo a URL de pesquisa da Amazon
    const url = `https://www.amazon.com.br/s?k=${encodeURIComponent(keyword)}`;
    
    console.log(`Fazendo requisição para: ${url}`);
    
    // Fazendo a requisição HTTP para a página de resultados
    const response = await axios.get(url, { headers });
    
    // Verificando se a requisição foi bem-sucedida
    if (response.status !== 200) {
      throw new Error(`Falha na requisição com status: ${response.status}`);
    }

    // Usando JSDOM para analisar o HTML
    const dom = new JSDOM(response.data);
    const document = dom.window.document;

    // Selecionando todos os elementos de produto na página
    const productElements = document.querySelectorAll('div[data-component-type="s-search-result"]');
    console.log(`Encontrados ${productElements.length} produtos`);

    // Array para armazenar os dados extraídos
    const products = [];

    // Iterando sobre cada elemento de produto
    productElements.forEach((element) => {
      try {
        // Extraindo o título do produto
        // Tentando diferentes seletores para o título
        let title = 'Título não disponível';
        
        // Tentativa 1: h2 a span
        const titleSpan = element.querySelector('h2 a span');
        if (titleSpan && titleSpan.textContent.trim()) {
          title = titleSpan.textContent.trim();
        } 
        // Tentativa 2: h2 a
        else {
          const titleLink = element.querySelector('h2 a');
          if (titleLink && titleLink.textContent.trim()) {
            title = titleLink.textContent.trim();
          }
        }
        
        // Tentativa 3: Qualquer texto dentro de h2
        if (title === 'Título não disponível') {
          const h2 = element.querySelector('h2');
          if (h2 && h2.textContent.trim()) {
            title = h2.textContent.trim();
          }
        }
        
        console.log('Título extraído:', title);

        // Extraindo a classificação (estrelas)
        const ratingElement = element.querySelector('span[aria-label*="estrelas"]');
        const rating = ratingElement ? 
          parseFloat(ratingElement.getAttribute('aria-label').match(/\d+[,.]\d+/)[0].replace(',', '.')) : 
          null;

        // Extraindo o número de avaliações
        const reviewCountElement = element.querySelector('span[aria-label*="estrelas"] + span, a[href*="customerReviews"] span');
        const reviewCount = reviewCountElement ? 
          parseInt(reviewCountElement.textContent.trim().replace(/[^\d]/g, '')) : 
          0;

        // Extraindo a URL da imagem do produto
        const imageElement = element.querySelector('img.s-image');
        const imageUrl = imageElement ? imageElement.getAttribute('src') : null;

        // Extraindo o preço (opcional)
        const priceElement = element.querySelector('span.a-price-whole');
        const price = priceElement ? 
          priceElement.textContent.trim() : 
          'Preço não disponível';

        // Extraindo o link do produto
        let productUrl = null;
        
        // Tentativa 1: Link no título
        const linkElement = element.querySelector('h2 a');
        if (linkElement) {
          const relativeUrl = linkElement.getAttribute('href');
          if (relativeUrl) {
            // Verificando se é uma URL absoluta ou relativa
            productUrl = relativeUrl.startsWith('http') ? 
              relativeUrl : 
              `https://www.amazon.com.br${relativeUrl}`;
          }
        }
        
        // Tentativa 2: Qualquer link na área do produto
        if (!productUrl) {
          const anyLink = element.querySelector('a[href*="/dp/"]');
          if (anyLink) {
            const relativeUrl = anyLink.getAttribute('href');
            if (relativeUrl) {
              productUrl = relativeUrl.startsWith('http') ? 
                relativeUrl : 
                `https://www.amazon.com.br${relativeUrl}`;
            }
          }
        }
        
        // Limpando a URL para remover parâmetros de rastreamento
        if (productUrl) {
          try {
            const url = new URL(productUrl);
            // Extraindo o ID do produto (ASIN)
            const dpMatch = url.pathname.match(/\/dp\/([A-Z0-9]+)/);
            if (dpMatch && dpMatch[1]) {
              // Construindo URL limpa com o ASIN
              productUrl = `https://www.amazon.com.br/dp/${dpMatch[1]}`;
            } else {
              // Mantendo apenas o caminho principal se não encontrar o padrão /dp/
              productUrl = `https://www.amazon.com.br${url.pathname}`;
            }
          } catch (e) {
            console.error('Erro ao processar URL:', e.message);
          }
        }
        
        console.log('Link do produto:', productUrl);

        // Adicionando o produto ao array
        products.push({
          title,
          rating,
          reviewCount,
          imageUrl,
          price,
          productUrl
        });
      } catch (error) {
        console.error('Erro ao extrair dados de um produto:', error.message);
      }
    });

    return products;
  } catch (error) {
    console.error('Erro durante a raspagem da Amazon:', error.message);
    throw error;
  }
}