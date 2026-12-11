# QuickOrder — manutenção e refatoração de sistema legado

Projeto acadêmico de Engenharia de Software baseado no trecho JavaScript apresentado no PDF da atividade. Como não foi disponibilizado um ZIP de projeto-base, a versão inicial foi transcrita do enunciado e essa limitação é registrada no relatório.

## Requisitos
- Node.js 20 ou superior
- npm

## Instalação
```bash
npm install
```

## Testes
```bash
npm test
```

O projeto usa Vitest 2.1.9. Os testes estão em `tests/pedidos.test.js`.

## Estrutura
- `src/pedidos.js`: módulo QuickOrder refatorado.
- `tests/pedidos.test.js`: testes Vitest dos cenários exigidos.
- `evidencias/`: saídas textuais de validação e linha de base.
- `docs/fluxo.md`: representação do fluxo e responsabilidades.

## Regras implementadas
- Pedido com pelo menos um item.
- Preço e quantidade finitos e maiores que zero.
- Desconto premium de 10% ou cupom BLACK20 de 20%, sem acumulação; prevalece o maior.
- Frete padrão de R$ 10,00 e expresso de R$ 25,00.
- Total arredondado para duas casas decimais.
- Entradas inválidas geram erro claro e não registram pedido.

## Observação sobre a linha de base
O professor incluiu o código legado no PDF, mas não forneceu a configuração do Vitest nem os testes iniciais mencionados no roteiro. Por isso, o código original foi transcrito e a linha de base foi verificada com o test runner nativo do Node.js (`node --test`); os testes de entrega permanecem escritos para Vitest.

## Verificação adicional (Node.js nativo)
Neste ambiente de preparação, a instalação do Vitest não foi concluída por limitação de acesso/tempo ao registro npm. Para reproduzir as evidências sem dependência externa:
```bash
node --test tests/baseline.test.mjs
node --test tests/validacao.test.mjs
```
A primeira saída histórica, obtida com o código legado antes da correção, está em `evidencias/linha-de-base.txt`. A execução após a manutenção está em `evidencias/apos-manutencao.txt`.
