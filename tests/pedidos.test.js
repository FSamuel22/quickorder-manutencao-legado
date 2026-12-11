import { beforeEach, describe, expect, it } from 'vitest';
import { criarPedido, listarPedidos, limparPedidos } from '../src/pedidos.js';

beforeEach(() => limparPedidos());

describe('QuickOrder — regras de negócio', () => {
  it('calcula pedido comum com frete padrão', () => {
    expect(criarPedido('Ana', 'comum', [{ preco: 50, quantidade: 2 }]))
      .toEqual({ sucesso: true, total: 110 });
  });

  it('preserva desconto de 10% para cliente premium', () => {
    expect(criarPedido('Bia', 'premium', [{ preco: 100, quantidade: 1 }]))
      .toEqual({ sucesso: true, total: 100 });
  });

  it('aplica 20% de desconto para BLACK20', () => {
    expect(criarPedido('Caio', 'comum', [{ preco: 100, quantidade: 1 }], 'BLACK20'))
      .toEqual({ sucesso: true, total: 90 });
  });

  it('aplica somente o maior desconto entre premium e BLACK20', () => {
    expect(criarPedido('Dani', 'premium', [{ preco: 100, quantidade: 1 }], 'BLACK20'))
      .toEqual({ sucesso: true, total: 90 });
  });

  it('rejeita pedido vazio sem registrar pedido', () => {
    expect(() => criarPedido('Eva', 'comum', [])).toThrow(/pelo menos um item/i);
    expect(listarPedidos()).toHaveLength(0);
  });

  it('rejeita preço zero sem registrar pedido', () => {
    expect(() => criarPedido('Fábio', 'comum', [{ preco: 0, quantidade: 1 }]))
      .toThrow(/preço.*maior que zero/i);
    expect(listarPedidos()).toHaveLength(0);
  });

  it('rejeita quantidade negativa sem registrar pedido', () => {
    expect(() => criarPedido('Gabi', 'comum', [{ preco: 10, quantidade: -1 }]))
      .toThrow(/quantidade.*maior que zero/i);
    expect(listarPedidos()).toHaveLength(0);
  });

  it('calcula frete expresso de R$ 25,00', () => {
    expect(criarPedido('Hugo', 'comum', [{ preco: 20, quantidade: 1 }], null, true))
      .toEqual({ sucesso: true, total: 45 });
  });

  it('arredonda o total para duas casas decimais', () => {
    expect(criarPedido('Iara', 'comum', [{ preco: 10.005, quantidade: 1 }]))
      .toEqual({ sucesso: true, total: 20.01 });
  });

  it('não permite que a listagem altere o estado interno', () => {
    criarPedido('João', 'comum', [{ preco: 10, quantidade: 1 }]);
    const copia = listarPedidos();
    copia[0].itens[0].preco = 999;
    expect(listarPedidos()[0].itens[0].preco).toBe(10);
  });
});
