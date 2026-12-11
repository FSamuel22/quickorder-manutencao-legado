# Fluxo e responsabilidades

```text
Dados do cliente, tipo, itens, cupom e entrega
                    |
                    v
          Validar dados de entrada
                    |
          +---------+---------+
          |                   |
       Inválido             Válido
          |                   |
          v                   v
 Lançar erro claro     Calcular subtotal
  sem registrar               |
                              v
                   Selecionar maior desconto
                              |
                              v
                      Adicionar frete
                              |
                              v
                     Arredondar total
                              |
                              v
                      Registrar pedido
                              |
                              v
                 Retornar sucesso e total
```

As responsabilidades foram separadas em validação, cálculo de subtotal, seleção do desconto, cálculo de frete, composição do total e registro. O estado de pedidos permanece encapsulado no módulo.
