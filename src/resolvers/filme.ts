import { prisma } from "../lib/prisma";

export const filmeResolvers = {
  Query: {
    filmes: async () => {
      return await prisma.filme.findMany({
        include: {
          atores: {
            include: {
              ator: true,
            },
          },
          generos: {
            include: {
              genero: true,
            },
          },
        },
      });
    },

    filme: async (_: any, { id }: { id: string }) => {
      return await prisma.filme.findUnique({
        where: { id },
        include: {
          atores: {
            include: {
              ator: true,
            },
          },
          generos: {
            include: {
              genero: true,
            },
          },
        },
      });
    },
  },

  Mutation: {
    criarFilme: async (_: any, { input }: { input: any }) => {
      const { atorIds, generoIds, ...filmeData } = input;

      return await prisma.filme.create({
        data: {
          ...filmeData,
          atores: {
            create: atorIds.map((atorId: string) => ({ atorId })),
          },
          generos: {
            create: generoIds.map((generoId: string) => ({ generoId })),
          },
        },
        include: {
          atores: {
            include: {
              ator: true,
            },
          },
          generos: {
            include: {
              genero: true,
            },
          },
        },
      });
    },

    atualizarFilme: async (
      _: any,
      { id, input }: { id: string; input: any }
    ) => {
      const { atorIds, generoIds, ...filmeData } = input;

      await prisma.filmeAtor.deleteMany({
        where: { filmeId: id },
      });
      await prisma.filmeGenero.deleteMany({
        where: { filmeId: id },
      });

      return await prisma.filme.update({
        where: { id },
        data: {
          ...filmeData,
          atores: {
            create: atorIds.map((atorId: string) => ({ atorId })),
          },
          generos: {
            create: generoIds.map((generoId: string) => ({ generoId })),
          },
        },
        include: {
          atores: {
            include: {
              ator: true,
            },
          },
          generos: {
            include: {
              genero: true,
            },
          },
        },
      });
    },

    excluirFilme: async (_: any, { id }: { id: string }) => {
      await prisma.filme.delete({
        where: { id },
      });
      return true;
    },

    adicionarAtoresEmFilme: async (
      _: any,
      { filmeId, atorIds }: { filmeId: string; atorIds: string[] }
    ) => {
      for (const atorId of atorIds) {
        try {
          await prisma.filmeAtor.create({
            data: {
              filmeId,
              atorId,
            },
          });
        } catch (error) {
          console.error(error);
        }
      }

      return await prisma.filme.findUnique({
        where: { id: filmeId },
        include: {
          atores: {
            include: {
              ator: true,
            },
          },
          generos: {
            include: {
              genero: true,
            },
          },
        },
      });
    },

    removerAtorDeFilme: async (
      _: any,
      { filmeId, atorId }: { filmeId: string; atorId: string }
    ) => {
      await prisma.filmeAtor.deleteMany({
        where: {
          filmeId,
          atorId,
        },
      });

      return await prisma.filme.findUnique({
        where: { id: filmeId },
        include: {
          atores: {
            include: {
              ator: true,
            },
          },
          generos: {
            include: {
              genero: true,
            },
          },
        },
      });
    },

    adicionarGenerosEmFilme: async (
      _: any,
      { filmeId, generoIds }: { filmeId: string; generoIds: string[] }
    ) => {
      for (const generoId of generoIds) {
        try {
          await prisma.filmeGenero.create({
            data: {
              filmeId,
              generoId,
            },
          });
        } catch (error) {
          console.error(error);
        }
      }

      return await prisma.filme.findUnique({
        where: { id: filmeId },
        include: {
          atores: {
            include: {
              ator: true,
            },
          },
          generos: {
            include: {
              genero: true,
            },
          },
        },
      });
    },
  },

  Filme: {
    atores: (parent: any) => {
      return parent.atores?.map((fa: any) => fa.ator) || [];
    },
    generos: (parent: any) => {
      return parent.generos?.map((fg: any) => fg.genero) || [];
    },
  },
};
