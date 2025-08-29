import { z } from "zod";
import { prisma } from "../config/prisma";
import { createGeneralInformationSchema } from "../contract/generalInformationContract";
import { Prisma } from "@prisma/client";
import { update } from "../controllers/assistanceDetailsController";

export type CreateGeneralInformationType = z.infer<
  typeof createGeneralInformationSchema
>;

const transformDate = (date: string | Date): Date => {
  return typeof date === "string" ? new Date(date) : date;
};

interface GetGeneralInformationParams {
  page?: number;
  limit?: number;
  search?: string;
  codeNo?: string;
  groupName?: string;
}

export const generalInformationService = {
  createGeneralInformation: async (
    data: Prisma.GeneralInformationCreateInput
  ) => {
    try {
      const generalInformation = await prisma.generalInformation.create({
        data: {
          codeNo: data.codeNo,
          groupName: data.groupName,
          evaluationDate: transformDate(data.evaluationDate),
          evaluatorName: data.evaluatorName,
          headOfHousehold: data.headOfHousehold,
          address: data.address,
          businessPlan: data.businessPlan,
          disabledPerson: data.disabledPerson,
          capitalRecord: data.capitalRecord,
          confirmation: data.confirmation,
          familyMembers: data.familyMembers,
          familyLoss: data.familyLoss,
          externalSupport: data.externalSupport,
          financialRecord: data.financialRecord,
          geoLocation: data.geoLocation,
          informationProvider: data.informationProvider,
          otherInformationAboutDisabledPerson:
            data.otherInformationAboutDisabledPerson,
        },
        include: {
          address: true,
          informationProvider: true,
          familyMembers: true,
        },
      });
      return generalInformation;
    } catch (error) {
      console.error("Error creating general information:", error);
      throw new Error("Failed to create general information");
    }
  },
  getAllGeneralInformation: async (
    where: Prisma.GeneralInformationWhereInput,
    take: number,
    skip: number
  ) => {
    const generalInformation = await prisma.generalInformation.findMany({
      where,
      take,
      skip,
      include: {
        geoLocation: true,
        familyLoss: true,
        familyMembers: true,
        capitalRecord: true,
        financialRecord: true,
        externalSupport: true,
        confirmation: true,
        businessPlan: true,
        disabledPerson: {
          include: {
            disabilityInformation: { include: { toolsAreUsed: true } },
            assessedNeed: true,
            identifiedIssue: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    const total = await prisma.generalInformation.count({ where });
    return { data: generalInformation, total };
  },
  updateGeneralInformation: async (
    data: Prisma.GeneralInformationUpdateInput,
    id: number
  ) => {
    const generalInformation =await prisma.generalInformation.update({
      where: { id },
      data,
    });
    return generalInformation
  },
  getByCodeNo: async (codeNo: string) => {
    const generalInformation = await prisma.generalInformation.findUnique({
      where: {
        codeNo,
      },
      include: {
        address: true,
        informationProvider: true,
        geoLocation: true,
        familyLoss: true,
        familyMembers: true,
        capitalRecord: true,
        financialRecord: true,
        externalSupport: true,
        confirmation: true,
        businessPlan: true,
        otherInformationAboutDisabledPerson: true,
        disabledPerson: {
          include: {
            disabilityInformation: { include: { toolsAreUsed: true } },
            assessedNeed: true,
            identifiedIssue: true,
          },
        },
      },
    });
    if (!generalInformation) {
      throw new Error("Information not found");
    }
    return generalInformation;
  },
  getGeneralInformationById: async (id: number) => {
    const generalInformation = await prisma.generalInformation.findUnique({
      where: {
        id,
      },
      include: {
        address: true,
        informationProvider: true,
        geoLocation: true,
        familyLoss: true,
        familyMembers: true,
        capitalRecord: true,
        financialRecord: true,
        externalSupport: true,
        confirmation: true,
        businessPlan: true,
        otherInformationAboutDisabledPerson: true,
        disabledPerson: {
          include: {
            disabilityInformation: { include: { toolsAreUsed: true } },
            assessedNeed: true,
            identifiedIssue: true,
          },
        },
      },
    });
    if (!generalInformation) {
      throw new Error("Information not found");
    }

    return generalInformation;
  },
  deleteGeneralInformation: async (id: number) => {
    const generalInformation = await prisma.generalInformation.findUnique({
      where: {
        id,
      },
    });

    if (!generalInformation) {
      throw new Error("Information not found");
    }
    await prisma.generalInformation.update({
      where: { id },
      data: {
        isActive: false,
      },
    });
    // return updatedGeneralInformation;
  },
};
