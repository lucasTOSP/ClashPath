<p align="center">
  <a href="./README.md">🇺🇸 English</a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <strong>🇧🇷 Português (Brasil)</strong>
</p>

<p align="center">
  <img src="./docs/images/banner.png" alt="Clash Tracker — Acompanhe sua Vila no Clash of Clans" width="100%" />
</p>

<h1 align="center">Descubra exatamente quanto falta para maximizar sua vila — em 10 segundos.</h1>

<p align="center">
  <strong>Sem cadastro. Sem senha. Sem chave de API. Sem planilhas.</strong><br />
  Cole o JSON oficial exportado direto do Clash of Clans e veja toda a sua <strong>Vila Principal (CV 1–19)</strong> e <strong>Base do Construtor (CC 1–10)</strong> ganharem vida instantaneamente.
</p>

---

## Por que o Clash Tracker existe?

Quem joga Clash of Clans sabe o quanto é difícil ter clareza real sobre a evolução da vila:
- *"Quantos dias faltam para os meus construtores fecharem esse Centro da Vila?"*
- *"O Laboratório ou a Casa de Animais vai atrasar minha ida para o próximo CV?"*
- *"Quantos Minérios (azul, brilhante e estelar) ainda faltam para os Equipamentos dos meus Heróis?"*
- *"Quanto falta para liberar o 6º Construtor (B.O.B.)?"*

A maioria das ferramentas exige criar conta, configurar tokens ou atualizar dezenas de construções na mão. O **Clash Tracker** nasceu para eliminar toda essa fricção: você abre o site, cola o JSON oficial do jogo e tem imediatamente o raio-X completo da sua conta — com total privacidade, rodando 100% no seu navegador.

---

## Cada nível com seu visual real

Cada construção, defesa, armadilha, muro, Centro da Vila e Casa do Construtor atualiza automaticamente a imagem correspondente assim que o nível muda — incluindo os visuais **quebrados (`broken`)** da Mina de Gemas e da Torre de Relógios antes de serem reconstruídas na Base do Construtor.

<p align="center">
  <img src="./codigo/frontend/public/assets/town_hall/lvl_1.webp" height="62" alt="CV 1" />
  &nbsp;➜&nbsp;
  <img src="./codigo/frontend/public/assets/town_hall/lvl_9.webp" height="62" alt="CV 9" />
  &nbsp;➜&nbsp;
  <img src="./codigo/frontend/public/assets/town_hall/lvl_14.webp" height="62" alt="CV 14" />
  &nbsp;➜&nbsp;
  <img src="./codigo/frontend/public/assets/town_hall/lvl_19.webp" height="62" alt="CV 19" />
  &nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="./codigo/frontend/public/assets/defenses/cannon/lvl_1.webp" height="54" alt="Canhão Nv 1" />
  &nbsp;➜&nbsp;
  <img src="./codigo/frontend/public/assets/defenses/cannon/lvl_10.webp" height="54" alt="Canhão Nv 10" />
  &nbsp;➜&nbsp;
  <img src="./codigo/frontend/public/assets/defenses/cannon/lvl_16.webp" height="54" alt="Canhão Nv 16" />
  &nbsp;➜&nbsp;
  <img src="./codigo/frontend/public/assets/defenses/cannon/lvl_21.webp" height="54" alt="Canhão Nv 21" />
</p>

<p align="center">
  <img src="./codigo/frontend/public/assets/builder_base/resources/gem_mine/lvl_0.webp" height="48" alt="Mina de Gemas Quebrada" />
  &nbsp;➜&nbsp;
  <img src="./codigo/frontend/public/assets/builder_base/resources/gem_mine/lvl_10.webp" height="48" alt="Mina de Gemas Nv 10" />
  &nbsp;&nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="./codigo/frontend/public/assets/heroes/archer_queen/default.webp" height="58" alt="Rainha Arqueira" />
  <img src="./codigo/frontend/public/assets/heroes/dragon_duke/default.webp" height="58" alt="Duque Dracônico" />
  <img src="./codigo/frontend/public/assets/equipment/blizzard_axe/default.webp" height="52" alt="Machado Nevado" />
  <img src="./codigo/frontend/public/assets/helpers/builder_apprentice/default.webp" height="54" alt="Aprendiz de Construtor" />
  <img src="./codigo/frontend/public/assets/helpers/lab_assistant/default.webp" height="54" alt="Assistente de Laboratório" />
  <img src="./codigo/frontend/public/assets/helpers/alchemist/default.webp" height="54" alt="Alquimista" />
</p>

---

## O que torna o Clash Tracker diferente

| Recurso | O que resolve na prática |
| :--- | :--- |
| **⚡ Importação oficial em 1 clique** | Lê o JSON nativo do Clash of Clans e preenche Vila Principal e Base do Construtor juntas — construções, muros, armadilhas, heróis, laboratório, pets, equipamentos, ajudantes, modificações e timers ativos. |
| **⏱️ Cálculo realista de tempo e recursos** | Separa as filas de **Construtores**, **Laboratório** e **Pets**, mostra o custo de **Muros** separado das construções, aplica descontos do **Bilhete Dourado** (`0%` a `20%`) apenas onde vale no jogo e considera o **Aprendiz de Construtor** e o **Assistente de Laboratório**. |
| **🔔 Timers ao vivo com conclusão rápida** | Faz contagem regressiva em tempo real de tudo que está melhorando, avisa quando o **próximo construtor fica livre** e permite aplicar melhorias finalizadas em **1 clique**. |
| **⚔️ Atualizado até o CV 19 e CC 10** | Inclui Defesas Fundidas, Gigabomba, Salão dos Heróis, Ferreiro Nv. 11, Quartel das Equipes + 12 Equipes, Duque Dracônico, **subfiltros rápidos no Laboratório** e todos os **44 Equipamentos** (incluindo o Lendário **Machado Nevado**) com Minérios acompanhados sem distorcer o `%` geral da vila. |
| **🤖 Rastreador automático do 6º Construtor (B.O.B.)** | Acompanha automaticamente as 4 metas para liberar o B.O.B. a partir da sua Base do Construtor e das Modificações — com suporte a até 6 construtores na Vila Principal e 3 na Base do Construtor. |
| **🏆 Card para o Clã & App no Celular (PWA)** | Copie um resumo pronto para WhatsApp/Discord ou baixe um **Card de Progresso em PNG**. Também pode ser instalado na tela inicial do celular com carregamento instantâneo e cache offline dos sprites. |
| **🌍 Bilíngue & Múltiplas Contas** | Interface completa em **Português (PT-BR)** e **Inglês** com os nomes oficiais do jogo, temas **Noturno e Claro**, e suporte a várias contas salvas só no seu dispositivo. |

---

## Como usar (em 3 passos)

1. No **Clash of Clans**, vá em **Configurações → Mais Configurações → Exportar dados → Copiar**.
2. Abra o **Clash Tracker**, clique em **Importar JSON do Jogo** e cole (ou teste na hora com a **vila de exemplo** em 1 clique).
3. Acompanhe o progresso, veja seus timers ao vivo, filtre o que falta e compartilhe o card da sua vila no clã.

---

## Como o projeto foi construído

O Clash Tracker foi pensado desde o início em torno de dois pilares: **velocidade instantânea** e **zero dependência de servidor**.

- **100% Client-Side no Navegador:** Desenvolvido com **React, TypeScript, Vite e Tailwind CSS**. Tudo roda direto no dispositivo do jogador salvando no `localStorage` — sem backend, sem banco de dados e sem rastreamento.
- **Dados Oficiais Sincronizados:** Custos, tempos de melhoria e limites de cada Centro da Vila e Casa do Construtor são sincronizados diretamente dos dados oficiais do Clash of Clans por script, facilitando futuras atualizações de balanceamento.
- **Otimização Pesada de Imagens:** Mais de **1,8 GB** de artes originais do Supercell Fan Kit (PNGs em 4K/10K) passaram por um pipeline próprio em Python/Pillow que recortou margens vazias, removeu fundos brancos e converteu tudo para **1.031 sprites `.webp` nítidos pesando apenas ~9 MB no total**.
- **PWA Instalável:** Conta com manifesto web e Service Worker próprio que faz cache local dos sprites para abrir quase instantaneamente, inclusive offline.

<details>
<summary><strong>Para desenvolvedores: rodar localmente e publicar na Vercel</strong></summary>

```bash
# Rodar localmente (Node.js 20+)
cd codigo/frontend
npm install
npm run dev

# Rodar testes unitários e build de produção
npm test
npm run build
```

- **Deploy na Vercel:** Configure o **Root Directory** como `codigo/frontend` (Framework: `Vite`, Build: `npm run build`, Output: `dist`). Scripts auxiliares (`scripts/`) e documentação (`docs/`) ficam isolados fora do frontend publicado.
- **Atualizar preços e tempos oficiais:** `node scripts/syncOfficialData.mjs`

</details>

---

## Aviso Legal

Este material não é oficial e não é endossado pela Supercell. Para mais informações, consulte a [Política de Conteúdo de Fãs da Supercell](https://supercell.com/en/fan-content-policy/pt/).
