# DESIGN.md — Interactive Particle Object

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

Uma nuvem de milhares de pontos que segue o cursor, gira quando arrastada e muda de forma a cada capítulo: esfera, anel, gráfico.

## 1. Tema visual e atmosfera
Cor chapada e quente de ponta a ponta, e no meio dela um objeto vivo feito de pontos creme e azul-elétrico que respira, foge do cursor e se reorganiza em formas que explicam o produto.

**Objetivo:** Transformar uma ideia abstrata (dinheiro, dados, rede) em algo que a pessoa pode tocar.

Princípios de composição:
- Uma cor de campo domina a página inteira
- O objeto 3D é a única ilustração
- Cada capítulo corresponde a uma forma
- Texto preto direto sobre o campo

## 2. Paleta e papéis das cores
| Token | Papel | Valor |
|---|---|---|
| `--color-field` | Fundo dominante | #FF6A3D |
| `--color-cream` | Pontos e cartões | #FFF4E6 |
| `--color-electric` | Pontos de destaque e plano em destaque | #2340FF |
| `--color-ink` | Texto e botões | #1A0F0A |
| `--color-ink-2` | Texto secundário | #4A2414 |

## 3. Tipografia
- Display: **Space Grotesk**
- Texto: **Space Grotesk**
- Carregar de: https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 112px | 1 | 700 | -0.04em |
| h2 | 64px | 1 | 700 | -0.04em |
| body | 19px | 1.5 | 400 | 0 |
| small | 14px | 1.4 | 500 | 0 |

Hierarquia:
- Título display enorme à esquerda
- Etiquetas creme acima dos títulos de capítulo
- Plano em destaque em electric

## 4. Componentes
- **Objeto de partículas**: Points com ShaderMaterial; atributos de posição para cada forma; mistura por uniforme.
- **Etiqueta**: Pílula creme com texto ink 14 px.
- **Botão**: Pílula ink com texto creme, 50 px. Estados: foco com anel electric.
- **Card de plano**: Borda 1,5 px, raio card, preço grande; destaque em electric com texto branco.
- **Dúvida**: details/summary com fio entre itens e alvo de 44 px.

## 5. Layout
Espaçamento: Base de 8px. Escala: 8px, 16px, 24px, 32px, 56px, 80px, 104px.

Grid: 12 colunas, gutter de 16px, largura máxima de 1180px.
- Canvas fixo à direita no desktop e no topo no mobile
- Capítulos de 100svh rolam por cima
- Página final em cartão creme com cantos de 32 px

## 6. Profundidade, bordas e movimento
Raios: `card` 24px, `page` 32px, `pill` 999px.
Sombras:
- `none`: `none`

Durações: `morph` lerp 0.05, `spin` 0.0025 rad/quadro. Curva: `linear`.
- Esfera gira devagar e respira
- Mudança de forma suave pela rolagem
- Pontos se afastam do cursor num raio de 1,1 unidade
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

## 7. Faça e não faça
Faça:
- Ligar cada forma a uma mensagem
- Testar desempenho num celular simples

Não faça:
- Mais de 10 mil pontos no celular
- Segunda ilustração competindo com o objeto

## 8. Comportamento responsivo e acessibilidade
- No mobile, 60% das partículas e canvas com 58% da altura
- Texto ganha fundo do campo para ler por cima dos pontos

- Sem animação de respiração e giro com movimento reduzido
- Canvas com aria-label; conteúdo todo em HTML

## 9. Guia rápido para o agente
- Three.js r128 via CDN com ShaderMaterial próprio
- Este template não usa o theme.css: cores no bloco MARCA do HTML
- Todas as cores, fontes, raios e sombras vêm das variáveis do `theme.css` deste estilo; não use valores avulsos.
