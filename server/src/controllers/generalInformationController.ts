import { Request, Response } from "express";
import {
  createGeneralInformationSchema,
  getGeneralInformationQuerySchema,
} from "../contract/generalInformationContract";
import { generalInformationService } from "../services/generalInformationService";
import { Prisma } from "@prisma/client";

export const generalInformationController = {
  createGeneralInformation: async (req: Request, res: Response) => {
    try {
      const {
        codeNo,
        groupName,
        evaluationDate,
        evaluatorName,
        headOfHousehold,
        address,
        informationProvider,
        familyMembers,
      } = createGeneralInformationSchema.parse(req.body);

      const generalInformation =
        await generalInformationService.createGeneralInformation({
          codeNo,
          groupName,
          evaluationDate,
          evaluatorName,
          headOfHousehold,
        });

      res.json(generalInformation);
    } catch (error: any) {
      console.log("error :", error.message);
      res.status(500).json({ message: "Error creating general information" });
    }
  },
  getGeneralInformation: async (req: Request, res: Response) => {
    try {
      const {
        page = 1,
        limit = 10,
        codeNo,
        groupName,
        search,
      } = getGeneralInformationQuerySchema.parse(req.query);
      const take = Number(limit);
      const skip = (Number(page) - 1) * Number(limit);
      const where: any = {
        isActive: true,
        AND: [
          search
            ? {
                OR: [
                  {
                    codeNo: { contains: search, mode: "insensitive" },
                  },
                  // {
                  //   groupName: { contains: search, mode: "insensitive" },
                  // },
                  {
                    headOfHousehold: { contains: search, mode: "insensitive" },
                  },
                  // {
                  //   address: {contains: search, mode: "insensitive"},
                  // },
                  // {
                  //   familyMembers: {contains: search, mode: "insensitive"},
                  // },
                  // {
                  //   disablePerson:{contains: search, mode: "insensitive"},
                  // },
                
                ],
              }
            : undefined,
          codeNo ? { codeNo } : undefined,
          groupName ? { groupName } : undefined,
        ].filter(Boolean),
      };
      const generalInformations =
        await generalInformationService.getAllGeneralInformation(
          where,
          take,
          skip
        );
      res.status(200).json(generalInformations);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  },
  getGeneralInformationById: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const generalInformation =
        await generalInformationService.getGeneralInformationById(Number(id));
      res.status(200).json(generalInformation);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  },
  getGeneralInformationByQuery: async (req: Request, res: Response) => {
    try {
      const { id } = req.query;
      const generalInformation =
        await generalInformationService.getGeneralInformationById(Number(id));
      res.status(200).json(generalInformation);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  },
  getByCodeNo: async (req: Request, res: Response) => {
    try {
      const { codeNo } = req.query;
      const generalInformation = await generalInformationService.getByCodeNo(
        String(codeNo)
      );
      res.status(200).json(generalInformation);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  },
  deleteGeneralInformation: async (req: Request, res: Response) => {
    try {
      const { id } = req.body;
      await generalInformationService.deleteGeneralInformation(Number(id));
      res
        .status(200)
        .json({ message: "General Information deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  },
};
