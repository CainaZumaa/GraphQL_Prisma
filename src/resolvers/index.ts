import { filmeResolvers } from "./filme";
import { atorResolvers } from "./ator";
import { generoResolvers } from "./genero";

export const resolvers = {
  Query: {
    ...filmeResolvers.Query,
    ...atorResolvers.Query,
    ...generoResolvers.Query,
  },
  Mutation: {
    ...filmeResolvers.Mutation,
    ...atorResolvers.Mutation,
    ...generoResolvers.Mutation,
  },
  Filme: filmeResolvers.Filme,
  Ator: atorResolvers.Ator,
  Genero: generoResolvers.Genero,
};
