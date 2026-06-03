# AuraGames — Laboratório Web para Testes de Segurança

## 📌 Sobre o Projeto

O **AuraGames** é um laboratório web desenvolvido com foco educacional para estudo de:

- Desenvolvimento Web
- Integração Frontend + Backend
- Autenticação de usuários
- Banco de dados MySQL
- Testes de vulnerabilidades
- SQL Injection (SQLi)
- Análise de comportamento inseguro em aplicações web

O sistema simula uma loja online de videogames moderna, com interface inspirada em e-commerces reais, permitindo a realização de testes controlados em ambiente local.

---

# ⚠️ Aviso Importante

Este projeto foi desenvolvido **exclusivamente para fins educacionais e laboratoriais**.

O objetivo é demonstrar:
- falhas comuns de segurança,
- impactos de implementações inseguras,
- técnicas de análise e identificação de vulnerabilidades.

---

# 🛠️ Tecnologias Utilizadas

## Frontend
- HTML5
- CSS3
- TailwindCSS
- JavaScript

## Backend
- Node.js
- Express.js

## Banco de Dados
- MySQL

## Bibliotecas
- dotenv
- bcryptjs

---

# 📂 Estrutura do Projeto

```txt
laboratorio-teste/
│
├── database/
│   ├── schema.sql
│   └── seed.js
│
├── public/
│   ├── index.html
│   ├── login.html
│   ├── ps5.html
│   ├── xbox.html
│   ├── nintendo.html
│   │
│   └── js/
│       └── auth.js
│
├── server.js
├── package.json
├── .env
└── README.md
```

---

# 🚀 Funcionalidades

- Sistema de login
- Cadastro de usuários
- Integração com banco de dados
- Seed automática de usuários
- Interface moderna estilo e-commerce gamer
- Exibição de informações retornadas pelo banco
- Simulação de ambiente vulnerável
- Testes controlados de SQL Injection

---

# 👤 Usuários de Teste

| Nome | Email | Senha |
|---|---|---|
| Administrador | admin@auragames.com | admin123 |
| Tester BlackBox | tester@auragames.com | tester123 |
| Emanoel User | emanoel@auragames.com | emanoel123 |

---

# ⚙️ Configuração do Ambiente

## 1. Instalar Dependências

```bash
npm install
```

---

# 🗄️ Configuração do Banco de Dados

## Criar Banco

```sql
CREATE DATABASE loja_consoles;
```

---

## Configurar `.env`

```env
DB_HOST=localhost
DB_USUARIO=root
DB_SENHA=1234
DB_NOME=loja_consoles
DB_PORT=3306

PORT=3000
```

---

# 📥 Inserir Estrutura do Banco

Execute o arquivo `schema.sql`.

---

# Popular o Banco (Seed)

```bash
npm run seed
```

---

# ▶️ Iniciar o Projeto

## Iniciar MySQL no Windows

```powershell
net start MySQL80
```

Caso necessário:

```powershell
Get-Service *mysql*
```

---

## Iniciar Aplicação

```bash
npm start
```

ou

```bash
node server.js
```

---

# 🌐 Acesso

```txt
http://localhost:3000
```

---

# 🧪 Objetivos Educacionais

Este laboratório pode ser utilizado para:

- estudo de autenticação web;
- aprendizado de integração Node.js + MySQL;
- identificação de vulnerabilidades;
- testes de SQL Injection;
- análise de consultas inseguras;
- treinamento de segurança ofensiva básica;
- demonstração de práticas inseguras em ambiente controlado.

---

# 🔐 Exemplos de Temas Explorados

- SQL Injection
- Falta de sanitização
- Exposição de informações sensíveis
- Consultas inseguras
- Fluxos de autenticação inseguros
- Vazamento de dados

---

# 📚 Recomendação de Uso

Utilize preferencialmente:

- Máquina virtual
- Ambiente local
- Rede privada
- Banco de dados isolado

---

# 👨‍💻 Desenvolvido para fins acadêmicos

Projeto criado para estudo prático de:
- desenvolvimento web,
- banco de dados,
- segurança ofensiva,
- análise de vulnerabilidades,
- comportamento inseguro em aplicações web.

---

# 📄 Licença

Uso exclusivamente educacional.
