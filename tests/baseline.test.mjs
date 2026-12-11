import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { criarPedido, listarPedidos, limparPedidos } from '../src/pedidos.js';

beforeEach(() => limparPedidos());
test('baseline: pedido comum válido preserva total', () => {
  assert.deepEqual(criarPedido('Ana', 'comum', [{ preco: 50, quantidade: 2 }], null, false), { sucesso: true, total: 110 });
});
test('baseline: premium com BLACK20 não acumula descontos', () => {
  assert.deepEqual(criarPedido('Dani', 'premium', [{ preco: 100, quantidade: 1 }], 'BLACK20', false), { sucesso: true, total: 90 });
});
test('baseline: pedido vazio deve ser rejeitado sem registro', () => {
  assert.throws(() => criarPedido('Eva', 'comum', [], null, false), /pelo menos um item/i);
  assert.equal(listarPedidos().length, 0);
});
test('baseline: preço zero deve ser rejeitado sem registro', () => {
  assert.throws(() => criarPedido('Fábio', 'comum', [{ preco: 0, quantidade: 1 }], null, false), /preço.*maior que zero/i);
  assert.equal(listarPedidos().length, 0);
});
