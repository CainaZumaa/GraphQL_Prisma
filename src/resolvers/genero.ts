import { prisma } from "../lib/prisma";

export const generoResolvers = {
  Query: {
    generos: async () => {
      return await prisma.genero.findMany({
        include: {
          filmes: {
            include: {
              filme: true,
            },
          },
        },
      });
    },

    genero: async (_: any, { id }: { id: string }) => {
      return await prisma.genero.findUnique({
        where: { id },
        include: {
          filmes: {
            include: {
              filme: true,
            },
          },
        },
      });
    },
  },

  Mutation: {
    criarGenero: async (_: any, { input }: { input: any }) => {
      return await prisma.genero.create({
        data: input,
      });
    },
  },

  Genero: {
    filmes: (parent: any) => {
      return parent.filmes?.map((fg: any) => fg.filme) || [];
    },
  },
};
