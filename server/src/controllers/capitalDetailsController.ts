import { Prisma } from "@prisma/client";
import { Request, Response } from "express";
import { capitalAndFinancialRecordSchema } from "../contract/generalInformationContract";
import {
  createCapitalDetailsService,
  getCapitalDetailsService,
  updateCaptialDetailsService,
} from "../services/capitalDetailsService";
import { createFinancialRecordService, getFinancialRecordService } from "../services/financialRecordService";

const createCapitalDetails = async (req: Request, res: Response) => {
  try {
    const data = capitalAndFinancialRecordSchema.parse(req.body);
    const capitalRecord = data.capitalRecord;
    const financialRecord = data.financialRecord;

    // Process capital records
    const resultData = await Promise.all(
      capitalRecord.map(async (record) => {
        const { generalInformationId, ...rest } = record;
        const newCapitalDetails = await createCapitalDetailsService({
          ...rest,
          generalInformation: { connect: { id: generalInformationId } },
        });
        return newCapitalDetails; // Return each new capital detail
      })
    );
    console.log("resultData :", resultData);

    const financialResult = await Promise.all(
      financialRecord.map(async (record) => {
        try {
          const { generalInformationId, ...rest } = record;
          const newFinancialRecord = await createFinancialRecordService({
            ...rest,
            generalInformation: { connect: { id: generalInformationId } },
          });
          return newFinancialRecord; 
        } catch (err) {
          console.log("error", err);
          res.status(500).json({message: err });
          return null; 
        }
      })
    );
    console.log("financialResult :", financialResult);

    res.status(201).json({ data: {...resultData, ...financialResult} });
  } catch (error: any) {
    console.log(error, "error");
    res.status(500).json({ message: error.message });
  }
};

// Get a business plan by ID
const getCapitalDetails = async (req: Request, res: Response) => {
  try {
    const { id, generalInformationId, limit = 10, page = 1 } = req.query;
    console.log(req.query,"qry")
    const take = Number(limit);
    const skip = Number(limit) * (Number(page) - 1);
    const where = {
      id: id ? Number(id) : undefined,
      generalInformationId: generalInformationId
        ? Number(generalInformationId)
        : undefined,
    };
    const result = await getCapitalDetailsService(where, take, skip);
    const financialResult = await getFinancialRecordService(where, take, skip)
    if (!result) {
      res
        .status(404)
        .json({ message: "Capital record not found" });
      return;
    }
    res.status(200).json({ data: {capital:result, financial: financialResult} });
  }catch (error: any) {
    console.log("error :", error.message);
    res.status(500).json({ message: "Error creating capital and financial record" });
  }
};

const updateCapitalDetails = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id, 10);
    const data = req.body;
    const result = await updateCaptialDetailsService(id, data);
    if (!result) {
      res.status(404).json({ message: "Business plan not found" });
      return;
    }
    res.status(200).json({ data: result });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
export const capitalDetailsController = {
  createCapitalDetails,
  getCapitalDetails,
  updateCapitalDetails,
};
