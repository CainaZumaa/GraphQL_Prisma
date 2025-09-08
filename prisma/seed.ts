import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed do banco de dados...");

  // Limpar dados existentes
  await prisma.filmeAtor.deleteMany();
  await prisma.filmeGenero.deleteMany();
  await prisma.filme.deleteMany();
  await prisma.ator.deleteMany();
  await prisma.genero.deleteMany();

  // Criar gêneros
  const generos = await Promise.all([
    prisma.genero.create({
      data: {
        nome: "Ação",
        descricao: "Filmes com sequências de alta energia e emocionantes",
      },
    }),
    prisma.genero.create({
      data: {
        nome: "Ficção Científica",
        descricao: "Filmes com temas futuristas e científicos",
      },
    }),
    prisma.genero.create({
      data: {
        nome: "Thriller",
        descricao: "Filmes suspensosos e emocionantes",
      },
    }),
    prisma.genero.create({
      data: {
        nome: "Drama",
        descricao: "Narrativas sérias e emocionais",
      },
    }),
  ]);

  // Criar atores
  const atores = await Promise.all([
    prisma.ator.create({
      data: {
        nome: "Keanu Reeves",
        dataNascimento: "1964-09-02",
        nacionalidade: "Canadense",
      },
    }),
    prisma.ator.create({
      data: {
        nome: "Leonardo DiCaprio",
        dataNascimento: "1974-11-11",
        nacionalidade: "Americano",
      },
    }),
    prisma.ator.create({
      data: {
        nome: "Ellen Page",
        dataNascimento: "1987-02-21",
        nacionalidade: "Canadense",
      },
    }),
    prisma.ator.create({
      data: {
        nome: "Heath Ledger",
        dataNascimento: "1979-04-04",
        nacionalidade: "Australiano",
      },
    }),
  ]);

  // Criar filmes com relacionamentos
  const matrix = await prisma.filme.create({
    data: {
      titulo: "The Matrix",
      ano: 1999,
      descricao: "Um programador descobre um mundo misterioso",
      atores: {
        create: [{ atorId: atores[0].id }],
      },
      generos: {
        create: [{ generoId: generos[0].id }, { generoId: generos[1].id }],
      },
    },
  });

  const inception = await prisma.filme.create({
    data: {
      titulo: "A Origem",
      ano: 2010,
      descricao:
        "Um ladrão que rouba segredos através de tecnologia de sonhos compartilhados",
      atores: {
        create: [{ atorId: atores[1].id }, { atorId: atores[2].id }],
      },
      generos: {
        create: [{ generoId: generos[0].id }, { generoId: generos[2].id }],
      },
    },
  });

  const darkKnight = await prisma.filme.create({
    data: {
      titulo: "Batman: O Cavaleiro das Trevas",
      ano: 2008,
      descricao: "Batman enfrenta seu maior desafio",
      atores: {
        create: [{ atorId: atores[3].id }],
      },
      generos: {
        create: [{ generoId: generos[0].id }, { generoId: generos[3].id }],
      },
    },
  });

  console.log("✅ Seed concluído com sucesso!");
  console.log(`📽️ Criados ${[matrix, inception, darkKnight].length} filmes`);
  console.log(`🎭 Criados ${atores.length} atores`);
  console.log(`🎬 Criados ${generos.length} gêneros`);
}

main()
  .catch((e) => {
    console.error("❌ Erro durante o seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
