import { Prisma, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createFinancialRecordService = async(
 data: Prisma.FinancialRecordCreateInput
)=>{
    return await prisma.financialRecord.create({data})
}
export const getFinancialRecordService = async(
where:Prisma.FinancialRecordWhereInput,
take:number,
skip: number,
)=>{
    return await prisma.financialRecord.findMany({
        where,
        take,
        skip
    })
}
export const updateFinancialRecordService = async(
id:number,
data:Prisma.FinancialRecordUpdateInput
)=>{
    return await prisma.financialRecord.update({
        where:{id},
        data
    })
}
export const deleteFinancialRecordService = async(
    id:number
)=>{
    return await prisma.financialRecord.delete({
        where:{id}
    })
}