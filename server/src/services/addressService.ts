import { Prisma, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createAddressService = async (
data: Prisma.AddressCreateInput
)=>{
    return await prisma.address.create({data})
}
export const getAddressService = async (
    where: Prisma.AddressWhereInput,
    take:number,
    skip:number
)=>{
    return await prisma.address.findMany({
        where, take, skip
    })
}
export const updateAddressService = async (
id: number,
data: Prisma.AddressUpdateInput
)=>{
    return await prisma.address.update({
        where:{id},
        data
    })
}
export const deleteAddressService = async (
id: number
)=>{
    return await prisma.address.delete({where:{id}})
}