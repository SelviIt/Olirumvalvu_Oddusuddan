// services/businessPlanService.js
import { z } from "zod";
import { prisma } from "../config/prisma";
import { createBusinessPlanAndOtherInformationSchema } from "../contract/generalInformationContract";
import { Prisma } from "@prisma/client";

export type CreateBusinessPlanAndOtherInformationType = z.infer<
  typeof createBusinessPlanAndOtherInformationSchema
>;

export const createBusinessPlan = async (data:Prisma.BusinessPlanCreateInput) => {
  return await prisma.businessPlan.create({
    data
    },
  );
};

export const getBusinessPlan = async (where:Prisma.BusinessPlanWhereInput, take:number, skip:number) => {
  return await prisma.businessPlan.findMany({
    where,
    take,
    skip
  });
};

export const updateBusinessPlan = async (id: number, data: Prisma.BusinessPlanUpdateInput) => {
  return await prisma.businessPlan.update({
    where: { id },
    data
  });
};
