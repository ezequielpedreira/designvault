# DESIGN.md — Isometric Explainer

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

O bairro ou o processo em maquete isométrica: cada passo acende uma parte da cena, com pulsos de luz correndo pelo caminho do serviço.

## 1. Tema visual e atmosfera
Uma maquete técnica sobre mesa verde-petróleo: central, postes, rua e casas em isometria, com luz verde-limão correndo pelo cabo. Explica o serviço sem jargão.

**Objetivo:** Mostrar como o serviço chega até o cliente, passo a passo, e levar à consulta ou contratação.

Princípios de composição:
- Cada passo do texto corresponde a uma parte da cena
- O resto da cena escurece quando um passo está ativo
- Limão só para sinal e ação; coral só para o técnico
- Cena desenhada por código, fácil de trocar

## 2. Paleta e papéis das cores
| Token | Papel | Valor |
|---|---|---|
| `--color-petrol` | Campo dominante | #0B4D4A |
| `--color-petrol-deep` | Faixa escura | #06302E |
| `--color-signal` | Sinal e ação | #D7F25A |
| `--color-coral` | Técnico e alertas | #FF7A59 |
| `--color-cream` | Fundo claro | #F4F1EA |
| `--color-ink` | Texto | #0F2321 |
| `--color-ink-2` | Texto secundário | #4B5F5C |

## 3. Tipografia
- Display: **Outfit**
- Texto: **Outfit**
- Carregar de: https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 68px | 1.05 | 600 | -0.03em |
| h2 | 52px | 1.05 | 600 | -0.03em |
| body | 17px | 1.55 | 400 | 0 |
| small | 15px | 1.45 | 500 | 0 |

Hierarquia:
- Promessa principal em display
- Lista de passos numerados
- Planos com velocidade em número grande

## 4. Componentes
- **Caixa isométrica**: Função que desenha topo, lado esquerdo e lado direito em tons do mesmo matiz.
- **Passo**: Botão com número em círculo, título e descrição que abre quando ativo. Estados: aria-pressed; ativo com fundo translúcido e número em signal.
- **Pulso**: Traço tracejado em signal com stroke-dashoffset animado.
- **Card de plano**: Raio card, velocidade em 52 px, preço sem quebra; destaque em petrol.
- **Consulta de CEP**: Input com máscara e botão que monta a mensagem do WhatsApp.

## 5. Layout
Espaçamento: Base de 8px. Escala: 8px, 12px, 16px, 24px, 32px, 56px, 80px, 104px.

Grid: 12 colunas, gutter de 24px, largura máxima de 1240px.
- Hero em duas colunas: passos à esquerda, maquete à direita
- No mobile, maquete primeiro
- Seções claras abaixo com planos e dúvidas

## 6. Profundidade, bordas e movimento
Raios: `card` 24px, `control` 14px, `pill` 999px.
Sombras:
- `glow`: `0 0 10px #D7F25A66`

Durações: `pulse` 1.6s, `step` 4.2s. Curva: `ease-in-out`.
- Passos trocam sozinhos a cada 4,2 s até a pessoa clicar
- Pulso corre no cabo em loop de 1,6 s
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

## 7. Faça e não faça
Faça:
- Desenhar a cena com os elementos reais do serviço
- Manter de 3 a 5 passos

Não faça:
- Cena cheia de detalhes que não explicam nada
- Usar o limão em texto sobre fundo claro

## 8. Comportamento responsivo e acessibilidade
- Abaixo de 820 px a maquete vai para o topo
- Passos continuam clicáveis com 44 px de altura

- Cena com role=img e título
- Sem troca automática e sem pulso com movimento reduzido
- Passos são botões com aria-pressed

## 9. Guia rápido para o agente
- SVG gerado por funções iso(x, y, z) e caixa(); nenhum asset externo
- Este template não usa o theme.css: cores no bloco MARCA do HTML
- Todas as cores, fontes, raios e sombras vêm das variáveis do `theme.css` deste estilo; não use valores avulsos.
