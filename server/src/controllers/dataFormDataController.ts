import { Request, Response } from "express";
import { GeneralInformationSchema } from "../contract/dataFormContract";
import { generalInformationService } from "../services/generalInformationService";

const createFormDataController = async (req: Request, res: Response) => {
  const { 
    disabledPerson,
    informationProvider,
    familyLoss,
    financialRecord,
    otherInformationAboutDisabledPerson,
    capitalRecord,
    externalSupport,
    geoLocation,
    businessPlan,
    confirmation,
    familyMembers,
    address,   
    ...rest 
} = GeneralInformationSchema.parse(req.body);
try{

    const exsistingPerson = await generalInformationService.getGeneralInformationById(undefined,rest.codeNo);
    if(exsistingPerson){
        res.status(500).json("Person With Same Code Already Exist")
        return
    }
    const generalInformation = generalInformationService.createGeneralInformation({...rest,address:address,familyMembers:familyMembers,informationProvider: informationProvider})
}catch(error){
    console.log("error", error);
    res.status(500).json(error);
}
};
