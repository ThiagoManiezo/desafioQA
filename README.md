# 🧪 Testes Automatizados com Cypress

Este projeto contém testes automatizados de front-end utilizando o [Cypress](https://www.cypress.io/), uma ferramenta poderosa para testes end-to-end em aplicações web.

---

## 📁 Estrutura do Projeto

```bash
.
├── cypress/
│   ├── e2e/              # Testes end-to-end
│   ├── fixtures/         # Dados mockados para os testes
│   ├── support/          # Arquivos de suporte (comandos personalizados, etc)
├── cypress.config.js     # Configuração principal do Cypress
├── package.json          # Dependências e scripts do projeto
├── README.md             # Este arquivo
📦 Dependências
Principais:
Cypress – Framework principal de testes.

DevDependencies comuns (verifique no seu package.json):
json
Copiar código
"devDependencies": {
  "cypress": "^13.0.0"
}
Você pode verificar todas as dependências com:

bash
Copiar código
npm list --depth=0
⚙️ Pré-requisitos
Node.js (recomendado: v18+)

npm ou yarn

🚀 Como Rodar o Projeto
1. Instalar as dependências:
bash
Copiar código
npm install
# ou
yarn install
2. Abrir o Cypress (modo interativo):
bash
Copiar código
npx cypress open
3. Rodar os testes no terminal (modo headless):
bash
Copiar código
npx cypress run
Isso executa todos os testes automaticamente no terminal.