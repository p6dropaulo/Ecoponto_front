# 🟦 Projeto — Interface Web do Sistema

Este repositório contém o front-end do EcoPonto, desenvolvido em Vite + React + TypeScript + Tailwind CSS + shadcn-ui. Para que o sistema funcione 100%, é necessário que o back-end em Java esteja rodando antes de iniciar o front-end.

## 🚀 Tecnologias Utilizadas

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn-ui

## 📦 Pré-requisitos

Antes de começar, você precisa ter instalado:

- Node.js e npm
- Java (para rodar o back-end)
- Back-end configurado e em execução

## 🖥️ Como rodar o sistema

### 1️⃣ Inicie o Back-end Java

Certifique-se de que o serviço Java já está rodando antes de subir o front-end.

**Sem o back-end ligado, algumas funcionalidades não irão funcionar.**

### 2️⃣ Clone o repositório

### 3️⃣ Entre no diretório do projeto

### 4️⃣ Instale as dependências

### 5️⃣ Rode o ambiente de desenvolvimento

```bash
npm run dev
```

## 🌐 Acesso ao sistema

Depois de rodar o comando acima, o front-end estará disponível em:

```
http://localhost:3030
```

Caso o Vite use outra porta automaticamente, você pode forçar no `vite.config.ts` adicionando:

```typescript
server: {
  port: 3030
}
```