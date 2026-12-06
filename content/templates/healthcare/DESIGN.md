# DESIGN.md — Healthcare

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

Clínica serena: verde-água e branco, cantos suaves, muito espaço e linguagem acolhedora. Agendamento e informação sem ansiedade.

## 1. Tema visual e atmosfera
Recepção de clínica com luz natural: verde-água calmo, muito branco, plantas, e um toque de pêssego para lembrar que tem gente cuidando. Nada aperta, nada pisca.

**Objetivo:** Reduzir a ansiedade do paciente e levá-lo a agendar ou encontrar uma informação sem esforço.

Princípios de composição:
- Corpo de texto grande (18 px) e frases curtas
- Uma ação por tela no fluxo de agendamento
- Ícones de linha com rótulo sempre visível
- Alertas só quando necessário, com explicação

## 2. Paleta e papéis das cores
| Token | Papel | Valor |
|---|---|---|
| `--color-bg` | Fundo | #F4F8F8 |
| `--color-surface` | Cartões | #FFFFFF |
| `--color-ink` | Texto | #12343B |
| `--color-text-2` | Texto secundário | #4A646A |
| `--color-primary` | Ação e marca | #0F7C8C |
| `--color-soft` | Fundo de destaque | #E3F1EF |
| `--color-warm` | Acento acolhedor | #F2A65A |
| `--color-alert` | Alerta | #B93D0C |
| `--color-border` | Bordas | #D7E5E6 |

## 3. Tipografia
- Display: **Figtree**
- Texto: **Figtree**
- Carregar de: https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 56px | 1.08 | 700 | -0.02em |
| h1 | 36px | 1.15 | 700 | -0.01em |
| h2 | 22px | 1.3 | 600 | 0 |
| body | 18px | 1.6 | 400 | 0 |
| small | 15px | 1.45 | 500 | 0 |

Hierarquia:
- Título acolhedor em display
- Cartões de especialidade com ícone e uma linha
- Próximos horários em destaque soft

## 4. Componentes
- **Botão**: Primary com texto branco, 52 px, raio control. Estados: hover escurece; foco com anel 3 px warm.
- **Seletor de horário**: Chips de 44 px com horário; selecionado em primary; indisponível riscado e com aria-disabled.
- **Card de profissional**: Foto redonda 56 px, nome, especialidade, próxima data em soft.
- **Stepper**: Passos numerados com linha entre eles; atual em primary, concluído com ✓.
- **Aviso**: Caixa com borda esquerda 4 px alert, ícone e texto explicativo.

## 5. Layout
Espaçamento: Base de 8px. Escala: 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px.

Grid: 12 colunas, gutter de 24px, largura máxima de 1160px.
- Hero com título, busca de especialidade e foto ou ilustração calma
- Passos de agendamento numerados em linha
- Seções com 96 px de respiro

## 6. Profundidade, bordas e movimento
Raios: `control` 12px, `card` 20px, `pill` 999px.
Sombras:
- `card`: `0 2px 12px #12343B0f`

Durações: `fast` 150ms, `base` 280ms. Curva: `ease-out`.
- Transições de passo com fade de 280 ms
- Nenhum movimento automático
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

## 7. Faça e não faça
Faça:
- Usar linguagem de cuidado ('vamos agendar')
- Mostrar o próximo passo sempre

Não faça:
- Vermelho fora de alertas reais
- Texto abaixo de 15 px
- Carrosséis automáticos
- Fotos de procedimentos

## 8. Comportamento responsivo e acessibilidade
- Abaixo de 768 px o stepper vira 'Passo 2 de 4' com barra
- Chips de horário em grade de 3
- Botão principal fixo no rodapé no mobile

- Mirar AAA no texto do corpo (ink sobre bg acima de 11:1)
- Alvos de toque de 48 px
- Formulários com rótulo visível e erro descrito em texto

## 9. Guia rápido para o agente
- Inputs com autocomplete adequado (name, tel, email)
- Datas com <time> e formato local
- Todas as cores, fontes, raios e sombras vêm das variáveis do `theme.css` deste estilo; não use valores avulsos.
