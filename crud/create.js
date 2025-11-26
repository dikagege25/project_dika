import prisma from "../lib/prisma.js";

export async function createDataBahan(unik, data) {
  const response = await prisma.bahan.findUnique({ where: { caption: unik } });
  if (!response) {
    console.log(unik);
  } else {
    try {
      const response = await prisma.bahan.create({ data });
      return response;
    } catch (error) {
      console.log(error);
    }
  }
}
