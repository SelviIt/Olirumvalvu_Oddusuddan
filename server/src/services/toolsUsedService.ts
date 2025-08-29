import { Prisma, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createToolsUsedService = async (
data: Prisma.ToolsAreUsedCreateInput
)=>{
    return await prisma.toolsAreUsed.create({
data
    })
}
export const getToolsUsedService = async(
where: Prisma.ToolsAreUsedWhereInput,
take:number,
skip:number,
)=>{
    return await prisma.toolsAreUsed.findMany({
where,
take,
skip
    })
}
export const updateToolsUsedService = async (
id : number,
data: Prisma.ToolsAreUsedUpdateInput
)=>{
    return await prisma.toolsAreUsed.update({
        where:{id},
        data
    })
}
export const deleteToolsUsedService = async (
id: number
)=>{
    return await prisma.toolsAreUsed.delete({
        where:{id}
    })
}