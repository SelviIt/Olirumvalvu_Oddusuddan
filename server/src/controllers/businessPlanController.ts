// controller/businessPlanController.js
// const businessPlanService = require('../services/businessPlanService');
import { createBusinessPlanAndOtherInformationSchema } from "../contract/generalInformationContract";
import {
  createBusinessPlan,
  getBusinessPlan,
  updateBusinessPlan,
} from "../services/businessPlanService";
import { Request, Response } from "express";
import {
  createOtherInformationService,
  getOtherInformationService,
} from "../services/otherInformationService";
import { Prisma } from "@prisma/client";
// Create a new business plan
const createBusinessPlanController = async (req: Request, res: Response) => {
  try {
    const { otherInformationAboutDisabledPerson, ...data } =
      createBusinessPlanAndOtherInformationSchema.parse(req.body);
    const result = await createBusinessPlan(data);
    const { generalInformationId, ...rest } =
      otherInformationAboutDisabledPerson;
    const otherInformation = await createOtherInformationService({
      ...rest,
      generalInformation: { connect: { id: generalInformationId } },
    });
    res.status(201).json({
      data: {
        ...result,
        otherInformationAboutDisabledPerson: otherInformation,
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Get a business plan by ID
const getBusinessPlanController = async (req: Request, res: Response) => {
  try {
    const { id, page = 1, limit = 10, generalInformationId } = req.query;
    const take = Number(limit);
    const skip = Number(limit) * (Number(page) - 1);
    const where = {
      id: id ? Number(id) : undefined,
      generalInformationId: generalInformationId
        ? Number(generalInformationId)
        : undefined,
    };
    const result = await getBusinessPlan(where, take, skip);
    const otherResult = await getOtherInformationService(where, take, skip);
    if (!result) {
      res.status(404).json({ message: "Business plan not found" });
      return;
    }
    res.status(200).json({
      data: {
        businessPlan: result,
        otherInformationAboutDisabledPerson: otherResult,
      },
    });
  } catch (error: any) {
    console.log("error :", error.message);
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update a business plan by ID
const updateBusinessPlanController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id, 10);
    const data = req.body;
    const result = await updateBusinessPlan(id, data);
    if (!result) {
      res
        .status(404)
        .json({ success: false, message: "Business plan not found" });
      return;
    }
    res.status(200).json({ data: result });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
export const businessPlanController = {
  createBusinessPlanController,
  getBusinessPlanController,
  updateBusinessPlanController,
};
