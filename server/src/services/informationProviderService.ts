import { Prisma, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createInformationProviderService = async (
data:Prisma.InformationProviderCreateInput
)=>{
    return await prisma.informationProvider.create({data})
}
export const getInformationProviderService = async (
where:Prisma.InformationProviderWhereInput,
take:number,
skip: number
)=>{
    return await prisma.informationProvider.findMany({
        where,
        take,
        skip
    })
}
export const updateInformationProviderService = async (
    id: number,
    data: Prisma.InformationProviderUpdateInput
)=>{
    return await prisma.informationProvider.update(
        {
            where:{id},
            data
        }
    )
}
export const deleteInformationProviderService = async (
id: number
)=>{
    return await prisma.informationProvider.delete({
        where:{id}
    })
}