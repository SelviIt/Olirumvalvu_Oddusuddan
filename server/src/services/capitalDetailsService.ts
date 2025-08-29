import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma";

export const createCapitalDetailsService = async (data:Prisma.CapitalRecordCreateInput) => {
    return await prisma.capitalRecord.create({
      data: {
        ...data,
      },
    });
  };
export const getCapitalDetailsService = async (where:Prisma.CapitalRecordWhereInput,take:number, skip: number) => {
    return await prisma.capitalRecord.findMany({
      where,
      take,
      skip
    });
  };
export const updateCaptialDetailsService= async (id: number, data: Prisma.CapitalRecordUpdateInput) => {
    return await prisma.capitalRecord.update({
      where: { id },
      data,
    });
  };

  export const deleteCapitalDetailsService = async (id: number)=>{
    return prisma.capitalRecord.delete({
      where:{id}
    })
  }