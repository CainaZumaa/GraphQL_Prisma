import { gql } from "apollo-server-express";

export const typeDefs = gql`
  type Filme {
    id: ID!
    titulo: String!
    ano: Int!
    descricao: String
    atores: [Ator!]!
    generos: [Genero!]!
    criadoEm: String!
  }

  type Ator {
    id: ID!
    nome: String!
    dataNascimento: String!
    nacionalidade: String
    filmes: [Filme!]!
    criadoEm: String!
  }

  type Genero {
    id: ID!
    nome: String!
    descricao: String
    filmes: [Filme!]!
    criadoEm: String!
  }

  input FilmeInput {
    titulo: String!
    ano: Int!
    descricao: String
    atorIds: [ID!]!
    generoIds: [ID!]!
  }

  input AtorInput {
    nome: String!
    dataNascimento: String!
    nacionalidade: String
  }

  input GeneroInput {
    nome: String!
    descricao: String
  }

  type Query {
    filmes: [Filme!]!
    filme(id: ID!): Filme
    atores: [Ator!]!
    ator(id: ID!): Ator
    generos: [Genero!]!
    genero(id: ID!): Genero
  }

  type Mutation {
    criarFilme(input: FilmeInput!): Filme!
    atualizarFilme(id: ID!, input: FilmeInput!): Filme
    excluirFilme(id: ID!): Boolean!
    adicionarAtoresEmFilme(filmeId: ID!, atorIds: [ID!]!): Filme
    removerAtorDeFilme(filmeId: ID!, atorId: ID!): Filme
    criarAtor(input: AtorInput!): Ator!
    atualizarAtor(id: ID!, input: AtorInput!): Ator
    excluirAtor(id: ID!): Boolean!
    criarGenero(input: GeneroInput!): Genero!
    adicionarGenerosEmFilme(filmeId: ID!, generoIds: [ID!]!): Filme
  }
`;
