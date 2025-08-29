import { Prisma, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const createIdentifiedIssues = async (
  data: Prisma.IdentifiedIssueCreateInput
) => {
  return await prisma.identifiedIssue.create({ data });
};

export const getIdentifiedIssues = async(
    where: Prisma.IdentifiedIssueWhereInput,
    take: number,
    skip: number
) => {
    return await prisma.identifiedIssue.findMany({
        where,
        take,
        skip
    })
}

export const updateIdentifiedIssues = async(
    id: number, data:Prisma.IdentifiedIssueUpdateInput
)=> {
    return await prisma.identifiedIssue.update({
        where:{id},
        data,
    })
}

export const deleteIdentifiedIssues = async(
    id:number
) => {
    return await prisma.identifiedIssue.delete({
        where:{id}
    })
}