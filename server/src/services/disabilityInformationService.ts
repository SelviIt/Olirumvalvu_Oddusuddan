import { Prisma, PrismaClient } from '@prisma/client';
import { number } from 'zod';

const prisma = new PrismaClient();

export const createDisablityInformationService = async (data: Prisma.DisabilityInformationCreateInput)=>{
    return await prisma.disabilityInformation.create({
        data
    })
}
export const getDisablityInformationService = async (
    where: Prisma.DisabilityInformationWhereInput,
    take: number,
    skip: number,
    
)=>{
    return await prisma.disabilityInformation.findMany({
        where,
        take,
        skip,
    })
}
export const updateDisablityInformationService = async (id:number,
    data: Prisma.DisabilityInformationUpdateInput
)=>{
    return await prisma.disabilityInformation.update({
        where:{id},
        data
    })
}
export const deleteDisablityInformationService = async (id: number)=>{
    await prisma.toolsAreUsed.deleteMany({
        where:{
            disablityInformationId:id
        }
    })
    return await prisma.disabilityInformation.delete({
        where:{id}
    })
}