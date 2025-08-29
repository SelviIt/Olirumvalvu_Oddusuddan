import { Prisma, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createOtherInformationService = async(
    data: Prisma.OtherInformationAboutDisabledPersonCreateInput
)=>{
    return await prisma.otherInformationAboutDisabledPerson.create({data})

}
export const getOtherInformationService = async(
    where:Prisma.OtherInformationAboutDisabledPersonWhereInput,
    take:number,
    skip:number
)=>{
    return await prisma.otherInformationAboutDisabledPerson.findMany({
        where,
        take,
        skip
    })

}
export const updateOtherInformationService = async(
    id: number, data: Prisma.OtherInformationAboutDisabledPersonUpdateInput
)=>{
    return prisma.otherInformationAboutDisabledPerson.update({
        where:{id},
        data
    })

}
export const deleteOtherInformationService = async(
    id: number
)=>{
    return prisma.otherInformationAboutDisabledPerson.delete({where:{id}})

}