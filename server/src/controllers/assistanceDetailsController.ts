// controllers/assessedNeedController.js

import { Request, Response } from "express";
import { externalSupportAndFamilyLossSchema } from "../contract/generalInformationContract";
import {
  deleteAssitanceDetails,
  updateAssitanceDetails,
} from "../services/assistanceDetailsService";
import {
  createConfirmationService,
  getConfirmationService,
} from "../services/confirmationService";
import { disabledPersonService } from "../services/disabledPersionService";
import {
  createExternalSupportService,
  getExternalSupportService,
} from "../services/externalSupportService";
import {
  createFamilyLoseService,
  getFamilyLoseService,
} from "../services/familyLoseService";
import {
  createGeoLocationService,
  getGeoLocationService,
} from "../services/geoLocationService";

export const create = async (req: Request, res: Response) => {
  try {
    const { externalSupport, geoLocation, familyLoss, confirmation } =
      externalSupportAndFamilyLossSchema.parse(req.body);
    const newExternlaSupport = await Promise.all(
      externalSupport.map(async (item) => {
        try {
          const { generalInformationId, ...rest } = item;
          return await createExternalSupportService({
            ...rest,
            generalInformation: { connect: { id: generalInformationId } },
          });
        } catch (error: any) {
          console.log("error :", error.message);
          res.status(500).json({ message: "Error creating expernal support" });
        }
      })
    );
    const newFamilyLoss = await Promise.all(
      familyLoss.map(async (item) => {
        try {
          const { generalInformationId, ...rest } = item;

          return await createFamilyLoseService({
            ...rest,
            generalInformation: { connect: { id: generalInformationId } },
          });
        } catch (err) {
          console.log("error", err);
          res.status(500).json({ error: err });
        }
      })
    );
    const { generalInformationId, ...geoLocationItem } = geoLocation;
    const newGeoLocation = await createGeoLocationService({
      ...geoLocationItem,
      generalInformation: { connect: { id: geoLocation.generalInformationId } },
    });
    const newconfirmation = await Promise.all(
      confirmation.map(async (item) => {
        try {
          const { generalInformationId, ...rest } = item;

          return await createConfirmationService({
            ...rest,
            generalInformation: { connect: { id: generalInformationId } },
          });
        } catch (err) {
          console.log("error", err);
          res.status(500).json({ error: err });
        }
      })
    );
    res.status(201).json({
      externalSupport: newExternlaSupport,
      familyLoss: newFamilyLoss,
      confirmation: newconfirmation,
      geoLocation: newGeoLocation,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getAssitanceDetailController = async (
  req: Request,
  res: Response
) => {
  try {
    const { id, generalInformationId, limit = 10, page = 1 } = req.query;
    const take = Number(limit);
    const skip = Number(limit) * (Number(page) - 1);
    const where = {
      id: id ? Number(id) : undefined,
      generalInformationId: generalInformationId
        ? Number(generalInformationId)
        : undefined,
    };
    const result = await getExternalSupportService(where, take, skip);
    const geolocation = await getGeoLocationService(where, take, skip);
    const familyLoss = await getFamilyLoseService(where, take, skip);
    const confirmation = await getConfirmationService(where, take, skip);
    res.status(200).json({
      externalSupport: result,
      geoLocation: geolocation,
      familyLoss: familyLoss,
      confirmation: confirmation,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const result = await updateAssitanceDetails(Number(id), data);
    res.status(200).json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const remove = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await deleteAssitanceDetails(Number(id));
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
