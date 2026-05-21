import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import pg from 'pg';

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient();

async function main() {
  console.log('Populando o banco de dados...');

  await prisma.categoria.createMany({
    data: [
      { nome: 'Camisetas' },
      { nome: 'Bonés' },
      { nome: 'Canecas' },
    ],
    skipDuplicates: true,
  });

  await prisma.tamanho.createMany({
    data: [
      { sigla: 'P' },
      { sigla: 'M' },
      { sigla: 'G' },
      { sigla: 'GG' },
      { sigla: 'G1' },
      { sigla: 'G2' },
    ],
    skipDuplicates: true,
  });

  await prisma.cor.createMany({
    data: [
      { nome: 'Preto', hex_code: '#000000' },
      { nome: 'Branco', hex_code: '#FFFFFF' },
      { nome: 'Cinza Mescla', hex_code: '#A6A6A6' },
      { nome: 'Azul Marinho', hex_code: '#000080' },
    ],
    skipDuplicates: true,
  });

  await prisma.estilo.createMany({
    data: [
      { nome: 'Geek' },
      { nome: 'Minimalista' },
      { nome: 'Retrô' },
      { nome: 'Tipografia' },
    ],
    skipDuplicates: true,
  });

  console.log('Seed finalizado com sucesso!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });