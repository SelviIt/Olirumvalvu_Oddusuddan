import { Request, Response } from "express";
import { createDisabledPersonSchema } from "../contract/generalInformationContract";
import { disabledPersonService } from "../services/disabledPersionService";

export const disabledPersonController = {
  createDisabledPerson: async (req: Request, res: Response) => {
    try {
      const data = createDisabledPersonSchema.parse(req.body);
      const disabledPerson = await disabledPersonService.create(data);
      res.json(disabledPerson);
    } catch (error: any) {
      console.log("error :", error.message);
      res.status(500).json({ message: "Error creating disabled person data" });
    }
  },
  getAllDisabledPersonsByGeneralInformationId: async (req: Request, res: Response) => {
    try {
      const { generalInformationId } = req.query;
      const disabledPersons = await disabledPersonService.getAll(
        Number(generalInformationId?? 0)
      );
      res.status(200).json(disabledPersons);
    } catch (error: any) {
      res.status(500).json(error.message);
    }
  },
  getDisabledPersonById: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const disabledPersons = await disabledPersonService.getById(
        Number(id)
      );
      res.status(200).json(disabledPersons);
    } catch (error: any) {
      res.status(500).json(error.message);
    }
  }
};
