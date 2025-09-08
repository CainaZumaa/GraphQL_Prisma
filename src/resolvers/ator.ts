import { prisma } from "../lib/prisma";

export const atorResolvers = {
  Query: {
    atores: async () => {
      return await prisma.ator.findMany({
        include: {
          filmes: {
            include: {
              filme: true,
            },
          },
        },
      });
    },

    ator: async (_: any, { id }: { id: string }) => {
      return await prisma.ator.findUnique({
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
    criarAtor: async (_: any, { input }: { input: any }) => {
      return await prisma.ator.create({
        data: input,
      });
    },

    atualizarAtor: async (
      _: any,
      { id, input }: { id: string; input: any }
    ) => {
      return await prisma.ator.update({
        where: { id },
        data: input,
      });
    },

    excluirAtor: async (_: any, { id }: { id: string }) => {
      await prisma.ator.delete({
        where: { id },
      });
      return true;
    },
  },

  Ator: {
    filmes: (parent: any) => {
      return parent.filmes?.map((fa: any) => fa.filme) || [];
    },
  },
};
