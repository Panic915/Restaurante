const restaurante = {
  nome: "Urban Burger",
  whatsapp: "5599999999999",
  taxaEntrega: 5
};

const produtos = [
  {
    id: 1,
    categoria: "Burgers",
    nome: "Burger Clássico",
    descricao: "Pão brioche, carne 180g, queijo",
    preco: 25.90,
    imagem: ""
  },
  {
    id: 2,
    categoria: "Bebidas",
    nome: "Coca-Cola Lata",
    descricao: "",
    preco: 6.00,
    imagem: ""
  }
];
function renderCategorias() {
  const container = document.getElementById("categorias");
  const categoriasUnicas = [...new Set(produtos.map(p => p.categoria))];

  categoriasUnicas.forEach(cat => {
    container.innerHTML += `
      <button onclick="filtrar('${cat}')"
      class="px-4 py-2 bg-gray-200 rounded-full whitespace-nowrap">
      ${cat}
      </button>
    `;
  });
}

function renderProdutos(lista) {
  const container = document.getElementById("produtos");
  container.innerHTML = "";

  lista.forEach(produto => {
    container.innerHTML += `
      <div class="bg-white p-4 rounded-xl shadow flex justify-between items-center">
        <div>
          <h3 class="font-bold">${produto.nome}</h3>
          <p class="text-sm text-gray-500">${produto.descricao}</p>
          <p class="text-green-600 font-semibold mt-1">
            R$ ${produto.preco.toFixed(2)}
          </p>
        </div>
        <button onclick="adicionarCarrinho(${produto.id})"
        class="bg-[#00A854] text-white px-4 py-2 rounded-lg">
        +
        </button>
      </div>
    `;
  });
}

function filtrar(categoria) {
  const filtrados = produtos.filter(p => p.categoria === categoria);
  renderProdutos(filtrados);
}

renderCategorias();
renderProdutos(produtos);