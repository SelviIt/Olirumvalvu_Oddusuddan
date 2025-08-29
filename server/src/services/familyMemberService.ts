import { Prisma, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createFamilyMemberService = async(
data: Prisma.FamilyMembersCreateInput
)=>{
    return await prisma.familyMembers.create({
        data
    })
}
export const getFamilyMemberService = async(
where: Prisma.FamilyMembersWhereInput,
take: number,
skip: number
)=>{
    return await prisma.familyMembers.findMany({
        where,
        take,
        skip
    })
}
export const updateFamilyMemberService = async(
id: number,
data: Prisma. FamilyMembersUpdateInput
)=>{
    return await prisma.familyMembers.update({
        where:{id},
        data
    })
}
export const deleteFamilyMemberService = async(
 id : number
)=>{
    return await prisma.familyMembers.delete({
        where:{id}
    })
}