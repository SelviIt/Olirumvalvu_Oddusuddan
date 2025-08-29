import { Prisma, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const createConfirmationService = async (
  data: Prisma.ConfirmationCreateInput
) => {
  return await prisma.confirmation.create({ data });
};
export const getConfirmationService = async (
  where: Prisma.ConfirmationWhereInput,
  take: number,
  skip: number
) => {
    return prisma.confirmation.findMany({
        where,
        take,
        skip
    })
};
export const updateConfirmationService = async (id: number, data: Prisma.ConfirmationUpdateInput) => {
    return prisma.confirmation.update({
        where:{id},
        data
    })
};
export const deleteConfirmationService = async (id: number) => {
    return prisma.confirmation.delete({where:{id}})
};
