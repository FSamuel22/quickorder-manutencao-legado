// Módulo QuickOrder refatorado a partir do código legado do enunciado.
// O estado de pedidos fica encapsulado neste módulo.
const pedidos = [];

function validarPedido(cliente, tipoCliente, itens, cupom, expresso) {
  if (typeof cliente !== 'string' || cliente.trim() === '') {
    throw new Error('O cliente deve ser informado.');
  }
  if (!['comum', 'premium'].includes(tipoCliente)) {
    throw new Error("O tipo de cliente deve ser 'comum' ou 'premium'.");
  }
  if (!Array.isArray(itens) || itens.length === 0) {
    throw new Error('O pedido deve possuir pelo menos um item.');
  }
  itens.forEach((item, indice) => {
    if (!item || typeof item !== 'object') {
      throw new Error(`O item ${indice + 1} deve ser um objeto válido.`);
    }
    if (typeof item.preco !== 'number' || !Number.isFinite(item.preco) || item.preco <= 0) {
      throw new Error(`O preço do item ${indice + 1} deve ser maior que zero.`);
    }
    if (typeof item.quantidade !== 'number' || !Number.isFinite(item.quantidade) || item.quantidade <= 0) {
      throw new Error(`A quantidade do item ${indice + 1} deve ser maior que zero.`);
    }
  });
  if (cupom !== null && cupom !== undefined && cupom !== 'BLACK20') {
    throw new Error('Cupom inválido. O único cupom aceito é BLACK20.');
  }
  if (typeof expresso !== 'boolean') {
    throw new Error('A modalidade de entrega deve ser informada como verdadeiro ou falso.');
  }
}

function calcularSubtotal(itens) {
  return itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
}

function obterMaiorDesconto(tipoCliente, cupom) {
  const descontoPremium = tipoCliente === 'premium' ? 0.10 : 0;
  const descontoCupom = cupom === 'BLACK20' ? 0.20 : 0;
  return Math.max(descontoPremium, descontoCupom);
}

function calcularFrete(expresso) {
  return expresso ? 25 : 10;
}

function calcularTotal(itens, tipoCliente, cupom, expresso) {
  const subtotal = calcularSubtotal(itens);
  const desconto = obterMaiorDesconto(tipoCliente, cupom);
  const valorComDesconto = subtotal * (1 - desconto);
  return Number((valorComDesconto + calcularFrete(expresso)).toFixed(2));
}

export function criarPedido(cliente, tipoCliente, itens, cupom = null, expresso = false) {
  validarPedido(cliente, tipoCliente, itens, cupom, expresso);

  const itensDoPedido = itens.map((item) => ({ ...item }));
  const pedido = {
    cliente: cliente.trim(),
    tipoCliente,
    itens: itensDoPedido,
    cupom: cupom ?? null,
    expresso,
    total: calcularTotal(itensDoPedido, tipoCliente, cupom, expresso),
  };

  // O pedido só é registrado depois que validação e cálculo terminam com sucesso.
  pedidos.push(pedido);
  return { sucesso: true, total: pedido.total };
}

export function listarPedidos() {
  // Evita que consumidores alterem diretamente o estado interno do módulo.
  return pedidos.map((pedido) => ({
    ...pedido,
    itens: pedido.itens.map((item) => ({ ...item })),
  }));
}

export function limparPedidos() {
  pedidos.length = 0;
}
