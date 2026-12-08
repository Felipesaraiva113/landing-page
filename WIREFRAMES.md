# Wireframes — Formação Python: Primeiros Passos

Referência estrutural: narrativa da Wexify. Identidade: navy + dourado, Sora/Inter, sem neon.
Todos os wireframes são desktop-first e indicam o comportamento mobile logo abaixo.

Legenda: `[ ]` botão/controle · `( )` ícone · `~~` textura de imagem · `---` divisória hairline · `#` âncora.

---

## 1. Header (sticky)

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│  (py) Formação Python    Como funciona  Benefícios  Depoimentos  Dúvidas      │
│                                                           [ Quero começar ]  │
└──────────────────────────────────────────────────────────────────────────────┘
   logo à esquerda            navegação de âncoras centralizada         CTA dourado
```

Mobile:

```text
┌──────────────────────────────────────┐
│  (py) Formação Python        (menu)  │
├──────────────────────────────────────┤
│  (menu aberto)                       │
│  Como funciona                       │
│  Benefícios                          │
│  Depoimentos                         │
│  Dúvidas                             │
│  [ Quero começar ]                   │
└──────────────────────────────────────┘
```

- Âncoras: `#como-funciona`, `#beneficios`, `#depoimentos`, `#faq`.
- CTA sempre visível; no mobile move para dentro do menu.
- Altura `h-16`, fundo `navy-950/85` com backdrop blur sutil e borda inferior hairline.

---

## 2. Hero `#hero` / `#lead-form`

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│  ✦ 100% para iniciantes                    ┌──────────────────────────────┐  │
│                                           │  Comece agora               │  │
│  Aprenda Python do Zero                   │                             │  │
│  no Curso Online e Gratuito               │  Nome Completo              │  │
│                                           │  [________________________] │  │
│  Estude de onde estiver, no seu ritmo,    │                             │  │
│  com a metodologia prática da Formação    │  E-mail profissional        │  │
│  Python.                                  │  [________________________] │  │
│                                           │                             │  │
│  [ Quero começar ]  [ Como funciona ]     │  [ GARANTIR MINHA VAGA ]    │  │
│                                           │                             │  │
│  ✓ Aulas ao vivo e gravadas               │  (lock) Seus dados estão    │  │
│  ✓ 100% online                            │         seguros             │  │
│                                           └──────────────────────────────┘  │
│  ~~~~~~~~ textura navy da imagem 1358310 (dessaturada, opacidade baixa) ~~~  │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

Mobile:

```text
┌──────────────────────────────────────┐
│  ✦ 100% para iniciantes              │
│  Aprenda Python do Zero              │
│  no Curso Online e Gratuito          │
│  Estude de onde estiver...           │
│  [ Quero começar ]                   │
│  ✓ Aulas ao vivo e gravadas          │
│  ✓ 100% online                       │
│  ┌────────────────────────────────┐  │
│  │  Card do formulário            │  │
│  │  Nome / E-mail / [Enviar]      │  │
│  └────────────────────────────────┘  │
└──────────────────────────────────────┘
```

- Grid `1 col` no mobile e `lg:grid-cols-2` no desktop, `gap-10`, itens centralizados.
- Imagem `1358310.png` apenas como textura de fundo: `grayscale`/duotone + overlay navy.
- Sem glow, sem halo, sem sombra dourada.

---

## 3. Highlights (faixa de confiança)

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│     (monitor) 100% Online      |     (clock) 20h de Conteúdo     |   (award) │
│                                                                  Certificado │
│                                                                      Digital │
└──────────────────────────────────────────────────────────────────────────────┘
```

Mobile:

```text
┌──────────────────────────┐
│  (monitor) 100% Online   │
│  (clock) 20h de Conteúdo │
│  (award) Certificado     │
└──────────────────────────┘
```

- Faixa sem heading, logo abaixo do Hero.
- Ícones em `gold-400`; separadores hairline no desktop, empilhado no mobile.

---

## 4. Como funciona `#como-funciona`

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│  ✦ Como funciona                                                             │
│                                                                              │
│  Como funciona a plataforma      ┌────────────────────────────────────────┐  │
│  online                          │  painel visual escuro                  │  │
│                                  │  ~~~~ imagem 1358310 (textura navy) ~~~│  │
│  ( ) Aulas ao vivo               │                                        │  │
│   │  Aulas ao vivo com chat de   │  (•) Aulas ao vivo                     │  │
│   │  tira-dúvidas em tempo real. │  (•) Acesso 24/7                       │  │
│   │                              │  (•) Comunidade exclusiva              │  │
│  ( ) Acesso 24/7                 └────────────────────────────────────────┘  │
│   │  Acesso às gravações e aos                                               │
│   │  materiais complementares                                                 │
│   │  24 horas por dia.                                                        │
│   │                                                                           │
│  ( ) Comunidade exclusiva                                                    │
│      Comunidade exclusiva para                                               │
│      networking, suporte e troca                                             │
│      com outros alunos.                                                      │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

Mobile:

```text
┌──────────────────────────────────┐
│  ✦ Como funciona                 │
│  Como funciona a plataforma      │
│  online                          │
│  ( ) Aulas ao vivo               │
│  ( ) Acesso 24/7                 │
│  ( ) Comunidade exclusiva        │
│  ┌────────────────────────────┐  │
│  │ painel visual com imagem   │  │
│  └────────────────────────────┘  │
└──────────────────────────────────┘
```

- Split `1 col` → `lg:grid-cols-2`.
- Timeline vertical com marcadores circulares e linha conectora; **sem numeração** (não é uma sequência real).
- Painel visual apenas com imagem tratada e as 3 linhas de status.

---

## 5. Benefícios `#beneficios`

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│  ✦ O que você vai dominar                                                    │
│                                                                              │
│  Feito para quem parte do absoluto zero                                      │
│  6 pilares essenciais para o seu crescimento                                 │
│                                                                              │
│  ┌────────────────────────────┐  ┌────────────────────┐  ┌────────────────┐  │
│  │ (icon)                     │  │ (icon)             │  │ (icon)         │  │
│  │ Lógica sem jargão          │  │ Python instalado   │  │ Exercícios     │  │
│  │ Entenda variáveis...       │  │ do zero            │  │ corrigidos     │  │
│  │                            │  │ Ambiente pronto... │  │ Nunca fique... │  │
│  └────────────────────────────┘  └────────────────────┘  └────────────────┘  │
│                                                                              │
│  ┌────────────────────┐  ┌────────────────────┐  ┌────────────────────────┐  │
│  │ (icon)             │  │ (icon)             │  │ (icon)                 │  │
│  │ Mini-projetos      │  │ Suporte quando     │  │ Certificado +          │  │
│  │ para portfólio     │  │ travar             │  │ trilha pós-curso       │  │
│  │ Saia com código... │  │ Ajuda para...      │  │ Saiba exatamente...    │  │
│  └────────────────────┘  └────────────────────┘  └────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────┘
```

Mobile: 1 coluna; tablet 2; desktop 3. Um card de destaque com borda dourada discreta.
Cards: `rounded-2xl`, `bg-navy-900/60`, borda `white/10`, hover `gold-400/40`, sem sombra.

---

## 6. Depoimentos `#depoimentos`

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│  ✦ + de 500 alunos                                                           │
│  + de 500 alunos • 4.9/5 de satisfação                                       │
│                                                                              │
│  ┌──────────────────────┐  ┌──────────────────────┐  ┌──────────────────────┐ │
│  │ ★★★★★                │  │ ★★★★★                │  │ ★★★★★                │ │
│  │ "Melhor curso de..." │  │ "Sempre tive medo..."│  │ "Conteúdo muito..."  │ │
│  │                      │  │                      │  │                      │ │
│  │ (CR) Camila R.       │  │ (JP) João P.         │  │ (ML) Marcos L.       │ │
│  │      Transição...    │  │      Estudante       │  │      Analista Jr.    │ │
│  └──────────────────────┘  └──────────────────────┘  └──────────────────────┘ │
│  ┌──────────────────────┐  ┌──────────────────────┐  ┌──────────────────────┐ │
│  │ ...                  │  │ ...                  │  │ ...                  │ │
│  └──────────────────────┘  └──────────────────────┘  └──────────────────────┘ │
└──────────────────────────────────────────────────────────────────────────────┘
```

Mobile: 1 coluna; tablet 2; desktop 3. Estrelas em `gold-400`; avatar de iniciais em círculo.
Sem `backdrop-blur`; fundo sólido `bg-navy-900/60`.

---

## 7. Dúvidas `#faq`

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│                            Dúvidas frequentes                                │
│                     Perguntas frequentes (heading)                           │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────┐  (+)      │ │
│  │  Preciso instalar algum programa pago antes de começar?     │           │ │
│  └──────────────────────────────────────────────────────────────┘           │ │
│  ┌──────────────────────────────────────────────────────────────┐  (+)      │ │
│  │  Por quanto tempo terei acesso às gravações das aulas?      │           │ │
│  └──────────────────────────────────────────────────────────────┘           │ │
│  ┌──────────────────────────────────────────────────────────────┐  (+)      │ │
│  │  O certificado do curso online tem o mesmo valor?           │           │ │
│  └──────────────────────────────────────────────────────────────┘           │ │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

Estado aberto:

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│  Preciso instalar algum programa pago antes de começar?          (x)        │
│                                                                              │
│  Não. Todo o conteúdo usa ferramentas gratuitas, e o guia de                 │
│  instalação acompanha cada passo no Windows e no Mac.                        │
└──────────────────────────────────────────────────────────────────────────────┘
```

- Largura `max-w-3xl`; botão `+` gira para `×`; `aria-expanded`/`aria-controls` mantidos.
- Abertura suave respeitando `prefers-reduced-motion`.

---

## 8. CTA final `#checkout`

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│                      ┌──────────────────────────┐                            │
│                      │   (py) anel dourado      │                            │
│                      └──────────────────────────┘                            │
│                                                                              │
│           Quero começar agora e dar meus primeiros passos em Python.         │
│                                                                              │
│                   Acesso por 1 ano, direto ao ponto, sem enrolação.          │
│                                                                              │
│                        [ INSCREVA-SE AGORA ]                                 │
│                                                                              │
│        Garantia incondicional de 7 dias • Sem mensalidade • Acesso imediato  │
│                                                                              │
│  ~~~~~~~~ textura navy da imagem 1358310 (apagada ao fundo) ~~~~~~~~~~~~~~~  │
└──────────────────────────────────────────────────────────────────────────────┘
```

- Conteúdo centralizado; botão dourado sólido → scroll para `#lead-form`.
- Anel dourado simples ao redor do logo Python; **sem glow/halo**.
- Um único formulário na página (no Hero).

---

## 9. Footer

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│  (py) Formação Python        CNPJ                 E-mail           Termos de  │
│  Formação premium de         00.000.000/0001-00   suporte@...      Uso       │
│  Python para absolutos                                                       │
│  iniciantes.                                                      Política    │
│  (yt) (ig) (in)                                                   de Privac. │
├──────────────────────────────────────────────────────────────────────────────┤
│  © 2026 Python: Primeiros Passos. Todos os direitos reservados.              │
└──────────────────────────────────────────────────────────────────────────────┘
```

Mobile: colunas empilhadas na ordem marca → institucional → contato → legal.
Links `#` com `aria-label`; ícones sociais mantidos; sem `<p>` aninhados.

---

## Resumo de responsividade

| Breakpoint | Comportamento |
|---|---|
| base (320/360) | 1 coluna, menu hambúrguer, form abaixo do texto, footer empilhado |
| `sm` (640) | grids de 2 colunas, footer 2 colunas |
| `md` (768) | depoimentos 2 colunas, tipografia sobe |
| `lg` (1024) | hero e “como funciona” em 2 colunas, benefícios 3 colunas, footer 4 colunas |
| `xl` (1280) | apenas contenção de largura; sem mudança estrutural |

## Regras visuais globais

- Sem neon: nenhum glow, `box-shadow` colorida, `drop-shadow`, halo ou gradiente radial luminoso.
- Dourado apenas em CTA, ícones-chave, kicker e estados ativos. Grandes áreas permanecem navy.
- Superfícies separadas por borda hairline, não por sombra.
- Sora em títulos grandes com tracking negativo; Inter no corpo; sentence case.
- Movimento restrito a abertura de menu/acordeão e estados de hover/focus.
