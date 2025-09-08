# 🎬 GraphQL API - Filmes, Atores e Gêneros

API GraphQL completa para gerenciamento de filmes, atores e gêneros utilizando **Apollo Server** e **Prisma ORM** com TypeScript.

## 🚀 Tecnologias Utilizadas

- **Node.js** + **TypeScript**
- **Apollo Server Express** - Servidor GraphQL
- **Prisma** - ORM para banco de dados
- **SQLite** - Banco de dados
- **Express** - Framework web
- **CORS** + **Helmet** - Segurança

## 📋 Funcionalidades

### Queries (Consultas)

- `filmes` - Lista todos os filmes
- `filme(id: ID!)` - Detalhes de um filme específico
- `atores` - Lista todos os atores
- `ator(id: ID!)` - Detalhes de um ator específico
- `generos` - Lista todos os gêneros
- `genero(id: ID!)` - Detalhes de um gênero específico

### Mutations (Modificações)

#### Filmes

- `criarFilme(input: FilmeInput!)` - Cria um novo filme
- `atualizarFilme(id: ID!, input: FilmeInput!)` - Atualiza um filme
- `excluirFilme(id: ID!)` - Exclui um filme
- `adicionarAtoresEmFilme(filmeId: ID!, atorIds: [ID!]!)` - Adiciona atores a um filme
- `removerAtorDeFilme(filmeId: ID!, atorId: ID!)` - Remove um ator de um filme
- `adicionarGenerosEmFilme(filmeId: ID!, generoIds: [ID!]!)` - Adiciona gêneros a um filme

#### Atores

- `criarAtor(input: AtorInput!)` - Cria um novo ator
- `atualizarAtor(id: ID!, input: AtorInput!)` - Atualiza um ator
- `excluirAtor(id: ID!)` - Exclui um ator

#### Gêneros

- `criarGenero(input: GeneroInput!)` - Cria um novo gênero

## 🛠️ Instalação e Configuração

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd graphql-api-prisma
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure o banco de dados

```bash
# Crie o arquivo .env na raiz do projeto
echo 'DATABASE_URL="file:./dev.db"' > .env

# Execute as migrações do Prisma
npm run db:migrate

# Gere o cliente Prisma
npm run db:generate

# Execute o seed para dados iniciais
npm run db:seed
```

### 4. Inicie o servidor

```bash
# Modo desenvolvimento (com hot reload)
npm run dev

# Modo produção
npm run build
npm start
```

## 📊 GraphQL Playground

Após iniciar o servidor, acesse o GraphQL Playground em:
**http://localhost:4000/graphql**

## 🎯 Exemplos de Uso

### Buscar todos os filmes

```graphql
query {
  filmes {
    id
    titulo
    ano
    descricao
    atores {
      nome
      nacionalidade
    }
    generos {
      nome
      descricao
    }
  }
}
```

### Criar um novo filme

```graphql
mutation {
  criarFilme(
    input: {
      titulo: "Interstellar"
      ano: 2014
      descricao: "Um filme sobre viagem no tempo e espaço"
      atorIds: ["ator-id-1", "ator-id-2"]
      generoIds: ["genero-id-1", "genero-id-2"]
    }
  ) {
    id
    titulo
    ano
    atores {
      nome
    }
    generos {
      nome
    }
  }
}
```

## 📁 Estrutura do Projeto

```
graphql-api-prisma/
├── src/
│   ├── schema/
│   │   └── typeDefs.ts          # Schema GraphQL
│   ├── resolvers/
│   │   ├── filme.ts            # Resolvers para filmes
│   │   ├── ator.ts             # Resolvers para atores
│   │   ├── genero.ts           # Resolvers para gêneros
│   │   └── index.ts            # Resolvers consolidados
│   ├── lib/
│   │   └── prisma.ts           # Cliente Prisma
│   └── index.ts                # Servidor Apollo
├── prisma/
│   ├── schema.prisma           # Schema do banco de dados
│   └── seed.ts                 # Dados iniciais
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## 🗄️ Schema do Banco de Dados

O projeto utiliza um banco SQLite com as seguintes entidades:

- **Filme**: id, titulo, ano, descricao, criadoEm
- **Ator**: id, nome, dataNascimento, nacionalidade, criadoEm
- **Genero**: id, nome, descricao, criadoEm
- **FilmeAtor**: Tabela de junção (many-to-many)
- **FilmeGenero**: Tabela de junção (many-to-many)

## 📜 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev              # Inicia servidor com hot reload

# Produção
npm run build           # Compila TypeScript
npm start              # Inicia servidor em produção

# Banco de dados
npm run db:migrate     # Executa migrações
npm run db:generate    # Gera cliente Prisma
npm run db:studio      # Abre Prisma Studio
npm run db:seed        # Executa seed do banco
npm run db:reset       # Reseta banco de dados
```

## 🔧 Configuração de Desenvolvimento

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DATABASE_URL="file:./dev.db"
PORT=4000
NODE_ENV=development
```

### Prisma Studio

Para visualizar e gerenciar os dados do banco:

```bash
npm run db:studio
```

## 👨‍💻 Autor

Desenvolvido como parte do curso de Arquitetura de Software - CEFET/RJ
