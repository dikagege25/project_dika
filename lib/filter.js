import prisma from "./prisma.js";

export default async function filter(unik, callback) {
  const response = await prisma.filter.findMany({
    cacheStrategy: { ttl: 0, swr: 0 },
  });
  try {
    response.map((dt) => {
      if (!dt.text === unik) {
        console.log("Negatif" + unik);
        return callback;
      }
    });
  } catch (error) {
    console.log(error);
  }
}
