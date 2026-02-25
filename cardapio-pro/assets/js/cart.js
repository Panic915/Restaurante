let carrinho = [];

const btnCarrinho = document.getElementById("btnCarrinho");

function adicionarCarrinho(id) {
  const produto = produtos.find(p => p.id === id);
  carrinho.push(produto);
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const contador = document.getElementById("contador");

  if (carrinho.length > 0) {
    btnCarrinho.classList.remove("hidden");
  } else {
    btnCarrinho.classList.add("hidden");
  }

  contador.innerText = carrinho.length;
}

btnCarrinho.addEventListener("click", abrirModalCarrinho);

function abrirModalCarrinho() {
  const modal = document.createElement("div");

  modal.id = "modalCarrinho";
  modal.className =
    "fixed inset-0 bg-black bg-opacity-50 flex justify-end";

  modal.innerHTML = `
    <div class="bg-white w-96 h-full p-5 overflow-y-auto">
      <h2 class="text-xl font-bold mb-4">Seu Pedido</h2>

      <div id="listaItens"></div>

      <textarea id="observacao"
      placeholder="Observações do pedido..."
      class="w-full border rounded-lg p-2 mt-4"></textarea>

      <div class="mt-4 font-bold text-lg">
        Total: R$ <span id="valorTotal">0.00</span>
      </div>

      <button onclick="finalizarPedido()"
      class="bg-[#00A854] text-white w-full py-3 mt-4 rounded-lg">
        Enviar pelo WhatsApp
      </button>

      <button onclick="fecharModal()"
      class="w-full py-2 mt-2 text-gray-500">
        Fechar
      </button>
    </div>
  `;

  document.body.appendChild(modal);
  renderItensCarrinho();
}

function fecharModal() {
  document.getElementById("modalCarrinho").remove();
}

function renderItensCarrinho() {
  const lista = document.getElementById("listaItens");
  const totalEl = document.getElementById("valorTotal");

  lista.innerHTML = "";
  let total = 0;

  carrinho.forEach((item, index) => {
    total += item.preco;

    lista.innerHTML += `
      <div class="flex justify-between items-center border-b py-2">
        <div>
          <p class="font-semibold">${item.nome}</p>
          <p class="text-sm text-gray-500">
            R$ ${item.preco.toFixed(2)}
          </p>
        </div>
        <button onclick="removerItem(${index})"
        class="text-red-500">
        ✕
        </button>
      </div>
    `;
  });

  totalEl.innerText = total.toFixed(2);
}

function removerItem(index) {
  carrinho.splice(index, 1);
  renderItensCarrinho();
  atualizarCarrinho();
}

function finalizarPedido() {
  let mensagem = "🛍️ *Novo Pedido* \n\n";

  let total = 0;

  carrinho.forEach(item => {
    mensagem += `• ${item.nome} - R$ ${item.preco.toFixed(2)}\n`;
    total += item.preco;
  });

  const obs = document.getElementById("observacao").value;

  if (obs) {
    mensagem += `\n📝 Observação: ${obs}\n`;
  }

  mensagem += `\n💰 Total: R$ ${total.toFixed(2)}`;

  const url = `https://wa.me/${restaurante.whatsapp}?text=${encodeURIComponent(mensagem)}`;

  window.open(url, "_blank");
}