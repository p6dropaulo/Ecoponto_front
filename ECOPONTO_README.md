# Ecoponto - Plataforma de Doação Sustentável

## 🌱 Sobre o Projeto

Ecoponto é uma plataforma que conecta doadores e associações para facilitar a doação e coleta de itens, promovendo sustentabilidade e economia circular.

## 🎯 Funcionalidades

### Para Doadores
- ✅ Cadastro e login com email/senha
- 📦 Criar, editar e deletar itens para doação
- 👤 Gerenciar perfil pessoal
- 📊 Visualizar status dos itens (disponível/coletado)

### Para Associações
- ✅ Cadastro e login com email/senha
- 🔍 Visualizar todos os itens disponíveis para coleta
- ✔️ Coletar itens de interesse
- 🏢 Gerenciar perfil da associação

## 🔐 Autenticação

A plataforma utiliza **JWT (JSON Web Tokens)** para autenticação. O token é armazenado no localStorage e anexado automaticamente em todas as requisições à API.

## 📋 Pré-requisitos

- Node.js (versão 16 ou superior)
- Backend Spring Boot rodando (veja configuração abaixo)

## ⚙️ Configuração

1. **Clone o projeto**

2. **Configure a URL da API**
   
   Crie um arquivo `.env` na raiz do projeto baseado no `.env.example`:
   
   ```bash
   # Backend API URL
   VITE_API_URL=http://localhost:8080/api
   ```

3. **Instale as dependências**
   
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento**
   
   ```bash
   npm run dev
   ```

   A aplicação estará disponível em `http://localhost:8080`

## 🌐 Rotas da Aplicação

### Rotas Públicas
- `/` - Página inicial
- `/login` - Login
- `/registrar-doador` - Cadastro de doador
- `/registrar-associacao` - Cadastro de associação

### Rotas Privadas - Doador
- `/doador/meus-itens` - Gerenciar itens para doação
- `/doador/perfil` - Perfil do doador

### Rotas Privadas - Associação
- `/associacao/itens-disponiveis` - Visualizar itens disponíveis
- `/associacao/perfil` - Perfil da associação

## 🔌 Integração com Backend

### Endpoints Públicos

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "usuario@email.com",
  "senha": "senha123"
}
```

#### Registro de Doador
```http
POST /api/auth/registrar
Content-Type: application/json

{
  "nome": "João Silva",
  "email": "joao@email.com",
  "senha": "senha123",
  "cpf": "12345678900",
  "telefone": "(11) 98765-4321",
  "tipoUsuario": "DOADOR"
}
```

#### Registro de Associação
```http
POST /api/associacoes
Content-Type: application/json

{
  "name": "Associação Exemplo",
  "cnpj": "12345678000100",
  "email": "contato@associacao.org",
  "phone": "(11) 3456-7890",
  "address": "Rua Exemplo, 123"
}
```

### Endpoints Privados (Requerem Token JWT)

Todos os endpoints privados devem incluir o header:
```
Authorization: Bearer <token>
```

O token é gerenciado automaticamente pelo interceptor do Axios.

## 🎨 Design System

A plataforma utiliza um design system baseado em sustentabilidade:

- **Cores primárias**: Verde (#2d8659 - HSL: 142, 76%, 36%)
- **Cores secundárias**: Verde claro para backgrounds
- **Cores de destaque**: Amarelo/laranja para CTAs
- **Gradientes**: Verde para primário
- **Bordas**: Arredondadas (0.75rem)

## 🔧 Tecnologias Utilizadas

- **React** - Framework UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool
- **Tailwind CSS** - Estilização
- **Shadcn/ui** - Componentes UI
- **Axios** - Cliente HTTP
- **React Router** - Roteamento
- **Sonner** - Notificações toast
- **Lucide React** - Ícones

## 📝 Fluxo de Autenticação

1. Usuário faz login ou registro
2. Backend retorna um token JWT e dados do usuário
3. Token é armazenado no localStorage
4. Token é anexado automaticamente em todas as requisições
5. Se o token expirar ou for inválido, o usuário é redirecionado para login

## 🔒 Segurança

- Validação de formulários no client-side
- Tokens JWT com expiração
- Proteção de rotas por tipo de usuário
- Interceptor de requisições para gerenciar autenticação
- Redirecionamento automático em caso de token inválido

## 📱 Responsividade

A plataforma é totalmente responsiva e funciona em:
- 📱 Mobile
- 💻 Tablet
- 🖥️ Desktop

## 🚀 Build para Produção

```bash
npm run build
```

Os arquivos otimizados estarão na pasta `dist/`.

## 🤝 Contribuindo

Sinta-se à vontade para contribuir com melhorias!

## 📄 Licença

Este projeto é open source.
