import { z } from "zod";
import { prisma } from "../config/prisma";
import { createDisabledPersonSchema } from "../contract/generalInformationContract";
import { Prisma } from "@prisma/client";

export type CreateDisabledPersonType = z.infer<
  typeof createDisabledPersonSchema
>;

const transformDate = (date: string | Date): Date => {
  return typeof date === "string" ? new Date(date) : date;
};

export const disabledPersonService = {
  // Create a new DisabledPerson entry
  create: async (data: Prisma.DisabledPersonCreateInput) => {


    const disabledPersonData = await prisma.disabledPerson.create({
      data,
      include:{
        disabilityInformation:true
      }
    }
  )

    return disabledPersonData;
  },
  // Fetch All DisabledPerson
  getAll: async (generalInformationId: number) => {
    const disabledPersons = await prisma.disabledPerson.findMany({
      where: {
        generalInformationId,
      },
      include: {
        disabilityInformation: {
          include: {
            toolsAreUsed: true,
          },
        },
        assessedNeed: true,
        identifiedIssue: true,
      },
    });
    return disabledPersons;
  },
  // Fetch DisabledPerson by ID
  getById: async (id: number) => {
    const disabledPerson = await prisma.disabledPerson.findMany({
      where: { generalInformationId: id },
      include: {
        disabilityInformation: {
          include: {
            toolsAreUsed: true,
          },
        },
        assessedNeed: true,
        identifiedIssue: true,
      },
    });

    if (!disabledPerson) {
      throw new Error("DisabledPerson not found");
    }

    return disabledPerson;
  },
 update: async (data: Prisma.DisabledPersonUpdateInput, id: number) => {
  return prisma.disabledPerson.update({
    where:{id},
    data
  })
 },
  // Update DisabledPerson details
  //   update: async (id: number, data: Partial<CreateDisabledPersonType>) => {
  //     const disabledPerson = await prisma.disabledPerson.findUnique({ where: { id } });

  //     if (!disabledPerson) {
  //       throw new Error("DisabledPerson not found");
  //     }

  //     const updatedDisabledPerson = await prisma.disabledPerson.update({
  //       where: { id },
  //       data: {
  //         ...data,
  //         dob: data.dob ? transformDate(data.dob) : undefined,
  //         disabilityInformation: data.disabilityInformation
  //           ? {
  //               deleteMany: {}, // Clear existing relationships
  //               create: data.disabilityInformation.map((disInfo) => ({
  //                 disabilityType: disInfo.disablityType,
  //                 explainTypeOfDisability: disInfo.explainTypeOfDisability,
  //                 reasonOfDisability: disInfo.reasonOfDisability,
  //                 yearOfDisability: disInfo.yearOfDisability,
  //                 toolsAreUsed: {
  //                   create: disInfo.toolsAreUsed.map((tool) => ({
  //                     toolName: tool.toolName,
  //                     notes: tool.notes,
  //                   })),
  //                 },
  //               })),
  //             }
  //           : undefined,
  //         assessedNeed: data.assessedNeed
  //           ? {
  //               upsert: {
  //                 create: data.assessedNeed,
  //                 update: {
  //                   where: { id: disabledPerson.assessedNeed?.id || 0 }, // Provide the ID of the existing record
  //                   data: data.assessedNeed,
  //                 },
  //               },
  //             }
  //           : undefined,
  //         identifiedIssue: data.identifiedIssue
  //           ? {
  //               upsert: {
  //                 create: data.identifiedIssue,
  //                 update: {
  //                   where: { id: disabledPerson.identifiedIssue?.id || 0 }, // Provide the ID of the existing record
  //                   data: data.identifiedIssue,
  //                 },
  //               },
  //             }
  //           : undefined,
  //       },
  //     });

  //     return updatedDisabledPerson;
  //   },

  // Delete DisabledPerson by ID
  delete: async (id: number) => {
    const disabledPerson = await prisma.disabledPerson.findUnique({
      where: { id },
    });

    if (!disabledPerson) {
      throw new Error("DisabledPerson not found");
    }

    await prisma.disabledPerson.delete({ where: { id } });
    return { message: "DisabledPerson deleted successfully" };
  },
};
