# 🚀 Projeto de Automação de Testes E2E - MockBank

## 📌 Sobre o Projeto

Este projeto foi desenvolvido por mim com foco em automação de testes End-to-End utilizando Cypress.

O objetivo foi simular cenários reais de validação em uma aplicação bancária, automatizando fluxos importantes como login, validações de campos e navegação da aplicação.

Além da automação, também busquei estruturar o projeto de forma organizada e próxima de ambientes utilizados no mercado de QA.

---

# 🛠 Tecnologias Utilizadas

- Cypress
- JavaScript
- Node.js
- Mochawesome
- Git
- GitHub

---

# 🌐 Aplicação Testada

🔗 https://app.mockbank.io/login

---

# 🎯 Objetivos da Automação

Os testes foram desenvolvidos para validar:

- Fluxo de login
- Campos obrigatórios
- Comportamentos inválidos
- Navegação da aplicação
- Estabilidade da interface
- Validações funcionais

---

# 📁 Estrutura do Projeto

```bash
mockbank-cypress-automation/
│
├── cypress/
│   ├── e2e/
│   │   ├── login.cy.js
│   │   ├── validation.cy.js
│   │   └── navigation.cy.js
│   │
│   ├── fixtures/
│   │   └── users.json
│   │
│   ├── support/
│   │   ├── commands.js
│   │   └── e2e.js
│
├── cypress.config.js
├── package.json
└── README.md
```

---

# ⚙️ Instalação

## Clonar repositório

```bash
git clone https://github.com/Bsalles2596/mockbank-cypress-automation.git
```

---

## Instalar dependências

```bash
npm install
```

---

# ▶️ Executando os Testes

## Abrir Cypress

```bash
npx cypress open
```

---

## Executar testes

```bash
npx cypress run
```

---

# 🧪 Cenários Automatizados

## ✅ Login com sucesso

Validação do fluxo principal de autenticação.

---

## ❌ Login inválido

Validação de comportamento com credenciais incorretas.

---

## ⚠️ Campos obrigatórios

Validação de envio vazio.

---

## 🌐 Navegação

Validação de carregamento da aplicação.

---

# 🧠 Estratégia Utilizada

Durante a automação procurei aplicar boas práticas como:

- Separação de cenários
- Reutilização de massa de dados
- Estrutura escalável
- Seletores mais estáveis
- Organização de testes

Também utilizei validações como:

```javascript
.should('be.visible')
```

para melhorar sincronização e estabilidade.

---

# 📊 Raciocínio da Automação

Escolhi automatizar o fluxo de login por ser uma funcionalidade crítica em aplicações bancárias.

Os testes foram divididos em cenários positivos e negativos para garantir melhor cobertura funcional.

Fluxos automatizados:

- Login válido
- Login inválido
- Campos obrigatórios
- Navegação da aplicação

---

# 📈 Melhorias Futuras

- Integração CI/CD
- GitHub Actions
- Page Objects
- Testes de API
- Relatórios Allure
- Execução paralela

---

# 👨‍💻 Autor

Bruno Ramos Salles

QA Analyst | Cypress | JavaScript

GitHub:
https://github.com/Bsalles2596

LinkedIn:
https://www.linkedin.com/in/brunnosalles/

---

# 📄 Licença

Projeto desenvolvido para fins educacionais e portfólio profissional.
