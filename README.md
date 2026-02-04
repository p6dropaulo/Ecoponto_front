# 🌐 EcoPonto — Interface Web

Esta é a interface web do ecossistema EcoPonto, desenvolvida para oferecer uma experiência fluida e intuitiva tanto para doadores quanto para associações de reciclagem.

---

## 🤖 Nota de Desenvolvimento

> Este front-end foi integralmente desenvolvido utilizando técnicas de **IA / Prompt Engineering**. A estrutura, os componentes e a lógica de estado foram gerados e refinados através de plataformas de geração de código. 

---

## 🔗 Integração com o Ecossistema

Para o funcionamento pleno desta interface, é indispensável que o serviço de back-end esteja ativo.

👉 **Repositório Back-end:** https://github.com/p6dropaulo/EcoPonto

---

## 🛠️ Stack Tecnológica

| Categoria      | Tecnologia                                           |
|----------------|------------------------------------------------------|
| Framework      | React com Vite                                       |
| Linguagem      | TypeScript (Tipagem estática para maior segurança)   |
| Estilização    | Tailwind CSS                                         |
| Componentes    | shadcn-ui (Componentes acessíveis e customizáveis)   |
| Ícones         | Lucide React                                         |

---

## ⚙️ Pré-requisitos

- **Node.js** (versão 18 ou superior)
- **npm** ou **yarn**
- **Back-end EcoPonto** em execução (Porta `9899`)

---

## 🚀 Como Rodar o Sistema

### 1. Preparar o ambiente

Certifique-se de que o **Back-end Java** já está rodando para que as chamadas de API (Login, Cadastro de Itens) funcionem.

### 2. Instalação e Execução

```bash
# Clone o repositório
git clone https://github.com/p6dropaulo/Ecoponto_front.git

# Entre na pasta
cd Ecoponto_front

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O sistema estará disponível em: 👉 `http://localhost:3030`

---

## 🧠 Funcionalidades Implementadas

- ✅ **Autenticação JWT**: Fluxo de login e proteção de rotas privadas.
- ✅ **Dashboard de Doações**: Visualização e cadastro de novos materiais recicláveis.
- ✅ **Painel de Associações**: Listagem de itens disponíveis para coleta em tempo real.
- ✅ **Interface Responsiva**: Adaptada para dispositivos móveis e desktop.

---

## 📚 Documentação Relacionada

- [README do Back-end](https://github.com/p6dropaulo/EcoPonto/blob/main/README.md)
- [Documentação Técnica (Wiki)](https://github.com/p6dropaulo/EcoPonto/blob/main/.wiki.md)
