# 🌌 ZenTracker — Painel Financeiro & Laboratório Angular

Bem-vindo ao **ZenTracker**! Este é um projeto de estudo desenvolvido com o **Angular** moderno para ajudar você a dominar os conceitos mais novos e recomendados da plataforma (Angular 18+).

O projeto é um gerenciador de finanças pessoais rico em design (dark mode com glassmorphism e micro-animações) e conta com um **Laboratório de Aprendizado** interativo integrado, onde você pode brincar com reatividade em tempo real.

---

## 🏗️ Arquitetura do Projeto

O Angular mudou muito nos últimos anos para se tornar mais simples, leve e performático. Este projeto adota a arquitetura de **Standalone Components** (Componentes Autônomos), o que significa que **não existem `NgModules` (`app.module.ts`)**. Cada componente declara diretamente o que precisa importar.

### Estrutura de Pastas e Arquivos Chave

```text
Project_angular/
├── src/
│   ├── main.ts                  # Ponto de entrada do aplicativo (inicializa o Angular)
│   ├── index.html               # Página HTML única (SPA) com fontes e ícones importados
│   ├── styles.css               # Estilos globais e variáveis de design (CSS custom properties)
│   └── app/
│       ├── app.ts               # Componente raiz principal (Shell Component)
│       ├── app.html             # Template estrutural contendo o Navbar e RouterOutlet
│       ├── app.css              # Estilo do layout do app
│       ├── app.config.ts        # Configurações globais (Roteamento, Localização em pt-BR)
│       ├── app.routes.ts        # Configuração de rotas de navegação
│       ├── components/
│       │   └── navbar.ts        # Menu de navegação superior (exemplo de template inline)
│       ├── directives/
│       │   └── highlight.directive.ts  # Diretiva customizada para efeitos de hover
│       ├── pages/
│       │   ├── dashboard.ts     # Painel principal de transações
│       │   ├── transaction-detail.ts # Editor detalhado de transações
│       │   ├── analytics.ts     # Análise de despesas e objetivos de poupança
│       │   └── sandbox.ts       # Laboratório interativo de conceitos Angular
│       ├── pipes/
│       │   └── category-icon.pipe.ts   # Pipe personalizado para converter texto em ícones
│       └── services/
│           └── finance.service.ts # Gerenciador de estado global usando Signals e LocalStorage
```

---

## ⚡ Conceitos do Angular Moderno Estudados no Projeto

Este repositório foi construído para servir como material de estudo dos seguintes recursos:

### 1. Signals (Reatividade Avançada)
Substitutos modernos ao RxJS para gerenciamento simples de estado síncrono. Veja como eles estão no [finance.service.ts](file:///c:/Users/migue/Downloads/aaaqwa/Project_angular/src/app/services/finance.service.ts):
- `signal<T>(val)`: Define um estado reativo modificável (`transactions`).
- `computed(() => val)`: Deriva estados automaticamente de outros signals (`balance`). É inteligente e só recalcula quando os signals dependentes mudam.
- `effect(() => { })`: Executa efeitos colaterais automaticamente sempre que os signals internos mudam (usado para salvar no `localStorage`).

### 2. Novo Fluxo de Controle (@if, @for)
Diga adeus ao `*ngIf` e `*ngFor`. O novo fluxo de controle nativo é mais performático e limpo:
```html
@if (showList()) {
  @for (item of frameworks(); track item) {
    <div>{{ item }}</div>
  } @empty {
    <p>Nenhum item na lista.</p>
  }
}
```

### 3. Formulários Reativos (Reactive Forms)
Garantem validações complexas e robustez no tratamento dos dados digitados. Usado no [dashboard.ts](file:///c:/Users/migue/Downloads/aaaqwa/Project_angular/src/app/pages/dashboard.ts) e no [transaction-detail.ts](file:///c:/Users/migue/Downloads/aaaqwa/Project_angular/src/app/pages/transaction-detail.ts):
- Acompanhamento de estados de toque (`touched`), validação (`invalid`) e envio automático do formulário.

### 4. Custom Pipes e Directives
- **Pipe (`categoryIcon`)**: Mapeia o texto da categoria diretamente para a string correspondente dos ícones da Google, mantendo o HTML limpo.
- **Directive (`appHighlight`)**: Intercepta eventos nativos de mouse (`mouseenter` e `mouseleave`) e altera visualmente a borda e o sombrio da caixa com efeito *glowing*.

---

## 🖥️ Páginas do Aplicativo

### 📂 1. Dashboard (`/dashboard`)
*   **O que faz**: Mostra os cartões de Balanço Total, Receitas e Despesas e a lista das transações recentes com filtros dinâmicos.
*   **Foco de Estudo**: Veja como o formulário de "Nova Transação" envia dados para o `FinanceService`, atualizando instantaneamente os valores agregados em tempo real através dos Signals.

### 📝 2. Detalhes da Transação (`/transaction/:id`)
*   **O que faz**: Exibe informações detalhadas de uma transação específica para que você possa editá-la ou excluí-la.
*   **Foco de Estudo**: Ensina como ler parâmetros da rota usando `ActivatedRoute` no método `ngOnInit` e pré-carregar um formulário reativo de edição.

### 📊 3. Análise & Objetivos (`/analytics`)
*   **O que faz**: Mostra uma barra de progresso empilhada com a distribuição percentual de gastos por categoria e gerencia metas de poupança (ex: comprar um computador, viajar).
*   **Foco de Estudo**: Demonstra o poder de `computed` para calcular percentuais dinâmicos a partir de um array complexo de despesas.

### 🧪 4. Laboratório (`/sandbox`)
*   **O que faz**: Uma página 100% voltada a testes práticos! Contém cartões interativos para testar Signals, Fluxo de Controle moderno, conversões de pipes padrões (moedas, datas, textos) e a aplicação da nossa diretiva customizada.

---

## 🚀 Como Executar o Projeto Localmente

Siga o passo a passo para rodar o app no seu computador:

1.  **Instale as Dependências**:
    Execute o comando no terminal para instalar todos os pacotes do Angular:
    ```bash
    npm install
    ```

2.  **Inicie o Servidor de Desenvolvimento**:
    Rode o servidor local:
    ```bash
    npm run start
    ```
    *(Ou `npx ng serve`)*

3.  **Abra no Navegador**:
    Acesse o link gerado no terminal:
    [http://localhost:4200](http://localhost:4200)

---

## 🧠 Dicas para seu Estudo

1.  Abra o [sandbox.ts](file:///c:/Users/migue/Downloads/aaaqwa/Project_angular/src/app/pages/sandbox.ts) e veja como a classe define os Signals e interage com o HTML correspondente.
2.  Tente adicionar uma nova categoria no formulário do Dashboard e mapear um ícone para ela no [category-icon.pipe.ts](file:///c:/Users/migue/Downloads/aaaqwa/Project_angular/src/app/pipes/category-icon.pipe.ts).
3.  Veja como os efeitos em `finance.service.ts` salvam dados no localStorage automaticamente sempre que você adiciona/remove despesas.
