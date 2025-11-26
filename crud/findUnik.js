import prisma from "../lib/prisma.js";

export async function findUnik(type, unik) {
  switch (type) {
    case "bahan":
      try {
        const response = await prisma.bahan.findUnique({
          where: { id: unik },
          cacheStrategy: { ttl: 0 },
        });
        return response;
      } catch (error) {
        console.log(error);
      }
      break;
    case "user":
      try {
        const response = await prisma.user.findUnique({
          where: {
            number: unik,
          },
          include: { Chat: true, _count: { select: { Chat: true } } },
          cacheStrategy: { ttl: 0 },
        });
        return response;
      } catch (error) {
        console.log(error);
      }
      break;
    case "profile":
      try {
        const response = await prisma.profile.findUnique({
          where: { name: unik },
          cacheStrategy: { ttl: 0 },
          include: { post: true, _count: { select: { post: true } } },
        });
        return response;
      } catch (error) {
        console.log(error);
      }
      break;
    default:
      break;
  }
}
