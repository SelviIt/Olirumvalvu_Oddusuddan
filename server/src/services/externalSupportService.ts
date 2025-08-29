import { Prisma, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createExternalSupportService = async(
 data: Prisma.ExternalSupportCreateInput
)=>{
    return await prisma.externalSupport.create({
        data
    })
}
export const getExternalSupportService = async(
 where:Prisma.ExternalSupportWhereInput,
 take: number,
 skip: number
)=>{
    return await prisma.externalSupport.findMany({
        where,
        take,
        skip
    })
}
export const updateExternalSupportService = async(
    id: number,
    data: Prisma.ExternalSupportUpdateInput
)=>{
    return await prisma.externalSupport.update({
        where:{id},
        data
    })
}
export const deleteExternalSupportService = async(
id: number
)=>{
   return await prisma.externalSupport.delete({
    where:{id}
   })
}   