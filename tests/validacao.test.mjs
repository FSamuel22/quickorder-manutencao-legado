import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { criarPedido, listarPedidos, limparPedidos } from '../src/pedidos.js';

beforeEach(() => limparPedidos());
test('pedido comum válido: subtotal 100 + frete 10 = 110', () => {
  assert.deepEqual(criarPedido('Ana', 'comum', [{ preco: 50, quantidade: 2 }]), { sucesso: true, total: 110 });
});
test('cliente premium: desconto 10% e frete padrão', () => {
  assert.deepEqual(criarPedido('Bia', 'premium', [{ preco: 100, quantidade: 1 }]), { sucesso: true, total: 100 });
});
test('cupom BLACK20: desconto 20% e frete padrão', () => {
  assert.deepEqual(criarPedido('Caio', 'comum', [{ preco: 100, quantidade: 1 }], 'BLACK20'), { sucesso: true, total: 90 });
});
test('premium e BLACK20: somente o maior desconto', () => {
  assert.deepEqual(criarPedido('Dani', 'premium', [{ preco: 100, quantidade: 1 }], 'BLACK20'), { sucesso: true, total: 90 });
});
test('pedido vazio: erro e nenhum registro', () => {
  assert.throws(() => criarPedido('Eva', 'comum', []), /pelo menos um item/i);
  assert.equal(listarPedidos().length, 0);
});
test('preço inválido: erro e nenhum registro', () => {
  assert.throws(() => criarPedido('Fábio', 'comum', [{ preco: 0, quantidade: 1 }]), /preço.*maior que zero/i);
  assert.equal(listarPedidos().length, 0);
});
test('quantidade inválida: erro e nenhum registro', () => {
  assert.throws(() => criarPedido('Gabi', 'comum', [{ preco: 10, quantidade: -1 }]), /quantidade.*maior que zero/i);
  assert.equal(listarPedidos().length, 0);
});
test('frete expresso: 20 + 25 = 45', () => {
  assert.deepEqual(criarPedido('Hugo', 'comum', [{ preco: 20, quantidade: 1 }], null, true), { sucesso: true, total: 45 });
});
test('total arredondado para duas casas', () => {
  assert.deepEqual(criarPedido('Iara', 'comum', [{ preco: 10.005, quantidade: 1 }]), { sucesso: true, total: 20.01 });
});
test('listagem não expõe estado interno mutável', () => {
  criarPedido('João', 'comum', [{ preco: 10, quantidade: 1 }]);
  const copia = listarPedidos(); copia[0].itens[0].preco = 999;
  assert.equal(listarPedidos()[0].itens[0].preco, 10);
});
