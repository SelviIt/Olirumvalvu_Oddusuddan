import { Prisma, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createFamilyLoseService = async(data: Prisma.FamilyLossCreateInput) =>{
    return await prisma.familyLoss.create({
        data
    })
}
export const getFamilyLoseService = async (where: Prisma.FamilyLossWhereInput, take:number, skip: number) =>{
    return await prisma.familyLoss.findMany({
        where,
        take,
        skip
    })
}
export const updateFamilyLoseService = async (id: number, data: Prisma.FamilyLossUpdateInput)=>{
    return await prisma.familyLoss.update({
        where:{id},
        data
    })
}
export const deleteFamilyLoseService = async (id:number)=>{
    return await prisma.familyLoss.delete({
        where:{id}
    })
}