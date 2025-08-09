// Selecionando elementos do DOM
const keywordInput = document.getElementById('keyword');
const searchButton = document.getElementById('search-btn');
const loadingElement = document.getElementById('loading');
const errorElement = document.getElementById('error');
const resultsElement = document.getElementById('results');
const productsContainer = document.getElementById('products-container');

// URL base da API (ajuste conforme necessário)
const API_BASE_URL = 'http://localhost:3000';

// Função para mostrar o indicador de carregamento
function showLoading() {
  loadingElement.style.display = 'flex';
  errorElement.style.display = 'none';
  resultsElement.style.display = 'none';
  searchButton.disabled = true;
}

// Função para mostrar mensagem de erro
function showError(message) {
  loadingElement.style.display = 'none';
  errorElement.style.display = 'block';
  resultsElement.style.display = 'none';
  searchButton.disabled = false;
  
  // Atualiza a mensagem de erro se fornecida
  if (message) {
    errorElement.querySelector('p').textContent = message;
  }
}

// Função para mostrar os resultados
function showResults() {
  loadingElement.style.display = 'none';
  errorElement.style.display = 'none';
  resultsElement.style.display = 'block';
  searchButton.disabled = false;
}

// Função para gerar as estrelas com base na classificação
function generateStars(rating) {
  if (rating === null) return '<span>Sem avaliação</span>';
  
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
  
  let starsHTML = '';
  
  // Adiciona estrelas cheias
  for (let i = 0; i < fullStars; i++) {
    starsHTML += '★';
  }
  
  // Adiciona meia estrela se necessário
  if (halfStar) {
    starsHTML += '★';
  }
  
  // Adiciona estrelas vazias
  for (let i = 0; i < emptyStars; i++) {
    starsHTML += '☆';
  }
  
  return starsHTML;
}

// Função para renderizar os produtos
function renderProducts(products) {
  // Limpa o container de produtos
  productsContainer.innerHTML = '';
  
  // Verifica se há produtos para exibir
  if (products.length === 0) {
    productsContainer.innerHTML = '<p class="no-results">Nenhum produto encontrado para esta palavra-chave.</p>';
    return;
  }
  
  // Cria um card para cada produto
  products.forEach(product => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    
    // Imagem com fallback para imagem não disponível
    const imageUrl = product.imageUrl || 'https://via.placeholder.com/300x300?text=Imagem+não+disponível';
    
    // Formata o HTML do card
    productCard.innerHTML = `
      <img src="${imageUrl}" alt="${product.title}" class="product-image">
      <div class="product-info">
        <h3 class="product-title">${product.title}</h3>
        <div class="product-rating">
          <span class="stars">${generateStars(product.rating)}</span>
          <span class="review-count">(${product.reviewCount || 0} avaliações)</span>
        </div>
        <div class="product-price">${product.price}</div>
        <a href="${product.productUrl}" target="_blank" class="product-link">Ver na Amazon</a>
      </div>
    `;
    
    productsContainer.appendChild(productCard);
  });
}

// Função para buscar produtos da API
async function fetchProducts(keyword) {
  try {
    showLoading();
    
    // Faz a requisição para a API
    const response = await fetch(`${API_BASE_URL}/api/scrape?keyword=${encodeURIComponent(keyword)}`);
    
    // Verifica se a resposta foi bem-sucedida
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Erro ao buscar produtos');
    }
    
    // Converte a resposta para JSON
    const data = await response.json();
    
    // Exibe os produtos
    renderProducts(data.products);
    showResults();
  } catch (error) {
    console.error('Erro:', error);
    showError(`Erro ao buscar produtos: ${error.message}`);
  }
}

// Event listener para o botão de busca
searchButton.addEventListener('click', () => {
  const keyword = keywordInput.value.trim();
  
  // Valida a entrada
  if (!keyword) {
    showError('Por favor, digite uma palavra-chave para buscar.');
    return;
  }
  
  fetchProducts(keyword);
});

// Event listener para permitir busca ao pressionar Enter
keywordInput.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    searchButton.click();
  }
});

// Inicializa a interface
document.addEventListener('DOMContentLoaded', () => {
  // Esconde os elementos de loading, erro e resultados inicialmente
  loadingElement.style.display = 'none';
  errorElement.style.display = 'none';
  resultsElement.style.display = 'none';
  
  // Foca no campo de entrada
  keywordInput.focus();
});