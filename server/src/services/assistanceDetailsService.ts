// services/assessedNeedService.js
import { Prisma, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createAssitanceDetails = async (data: Prisma.AssessedNeedCreateInput) => {
  return await prisma.assessedNeed.create({
    data,
  });
};

export const getAssitanceDetail = async (where:Prisma.AssessedNeedWhereInput,take:number, skip:number ) => {
  return await prisma.assessedNeed.findMany({
    where,
    take,
    skip,
    include: {
      disabledPerson: true,
    },
  });
};

export const updateAssitanceDetails = async (id: number, data:Prisma.AssessedNeedUpdateInput) => {
  return await prisma.assessedNeed.update({
    where: { id },
    data,
  });
};

export const deleteAssitanceDetails = async (id: number) => {
  return await prisma.assessedNeed.delete({
    where: { id },
  });
};
