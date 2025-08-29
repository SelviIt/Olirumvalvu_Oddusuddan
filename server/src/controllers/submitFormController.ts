import { Request, Response } from "express";
import { submitFormSchema } from "../contract/submitionFormContract";
import { generalInformationService } from "../services/generalInformationService";
import { Prisma } from "@prisma/client";
import { disabledPersonService } from "../services/disabledPersionService";
import { format } from "path";
import {
  createDisablityInformationService,
  deleteDisablityInformationService,
  updateDisablityInformationService,
} from "../services/disabilityInformationService";
import {
  createToolsUsedService,
  deleteToolsUsedService,
  getToolsUsedService,
  updateToolsUsedService,
} from "../services/toolsUsedService";
import { updateAddressService } from "../services/addressService";
import { updateInformationProviderService } from "../services/informationProviderService";
import {
  createGeoLocationService,
  getGeoLocationService,
  updateGeoLocationService,
} from "../services/geoLocationService";
import { createAssitanceDetails, updateAssitanceDetails } from "../services/assistanceDetailsService";
import {
  createIdentifiedIssues,
  getIdentifiedIssues,
  updateIdentifiedIssues,
} from "../services/identifiedIssueService";
import { createBusinessPlan, updateBusinessPlan } from "../services/businessPlanService";
import {
  createCapitalDetailsService,
  deleteCapitalDetailsService,
  getCapitalDetailsService,
  updateCaptialDetailsService,
} from "../services/capitalDetailsService";
import {
  createFinancialRecordService,
  deleteFinancialRecordService,
  updateFinancialRecordService,
} from "../services/financialRecordService";
import {
  createFamilyLoseService,
  deleteFamilyLoseService,
  updateFamilyLoseService,
} from "../services/familyLoseService";
import {
  createExternalSupportService,
  deleteExternalSupportService,
  updateExternalSupportService,
} from "../services/externalSupportService";
import {
  createConfirmationService,
  updateConfirmationService,
} from "../services/confirmationService";
import {
  createOtherInformationService,
  getOtherInformationService,
  updateOtherInformationService,
} from "../services/otherInformationService";
import {
  createFamilyMemberService,
  deleteFamilyMemberService,
  updateFamilyMemberService,
} from "../services/familyMemberService";

const transformDate = (date: string | Date): Date => {
  return typeof date === "string" ? new Date(date) : date;
};

const submitFormData = async (req: Request, res: Response) => {
  try {
    const { form1Data, form2Data, form3Data, form4Data, form5Data } =
      submitFormSchema.parse(req.body.data);
    const {
      codeNo,
      groupName,
      evaluationDate,
      evaluatorName,
      headOfHousehold,
      address,
      informationProvider,
    } = form1Data;
    const { disabledPerson } = form2Data;
    let modifiedExternal
    let modifiedCofirmation
    let modifiedFamilyLoss
    const modifiedDisabledPerson =
      form2Data.disabledPerson.disabilityInformation?.map((item) => ({
        ...item,
        toolsAreUsed: undefined,
        id: undefined,
      }));
    const modifiedFamilyMembers = await Promise.all(
      form1Data.familyMembers.map((item) => ({
        ...item,
        dob: item.dob ? transformDate(item.dob ?? "") : undefined,
        id: undefined,
      }))
    );
    if (form5Data) {
      modifiedFamilyLoss = await Promise.all(
        form5Data.familyLoss.map((item) => ({
          ...item,
          incidentDate: transformDate(item.incidentDate),
          id: undefined,
        }))
      );
      modifiedExternal = await Promise.all(
        form5Data.externalSupport.map((item) => ({
          ...item,
          dateReceived: item.dateReceived
            ? transformDate(item.dateReceived)
            : undefined,
          id: undefined,
        }))
      );
    }
    const otherInformationForm = {
      ...form2Data.otherInformations,
      ...(form3Data?.otherInformation ? form3Data?.otherInformation:{
        movement: "",
            selfCare: "",
            educationQualifications: "",
      }),
      ...form4Data?.otherInformation,
      ...form5Data?.otherInformation,
    };
    if (form5Data) {
      modifiedCofirmation = await Promise.all([
        form5Data.confirmation.map((item) => ({
          ...item,
          confirmDate: transformDate(item.confirmDate),
          id: undefined,
        })),
      ]);
    }
    const modifiedCapitalRecord = form3Data?.capitalRecord.map((item) => ({
      ...item,
      id: undefined,
    }));
    const toolsAreUsed = form2Data.disabledPerson.disabilityInformation?.map(
      (item) => item.toolsAreUsed
    );
    const generalInformationInput: Prisma.GeneralInformationCreateInput = {
      codeNo,
      groupName,
      evaluationDate,
      evaluatorName,
      headOfHousehold,
      address: { create: [address] },
      informationProvider: informationProvider
        ? {
            create: [
              {
                ...informationProvider,
                dob: informationProvider.dob ? transformDate(informationProvider.dob ): undefined,
              },
            ],
          }
        : undefined,
      businessPlan: form3Data ? {
        create: [form3Data.businessPlan],
      } : undefined,
      capitalRecord: modifiedCapitalRecord ?{
        createMany: {
          data: modifiedCapitalRecord,
        },
      } : undefined,
      externalSupport:modifiedExternal ?  {
        createMany: {
          data: modifiedExternal,
        },
      } : undefined,
      familyMembers: {
        createMany: {
          data: modifiedFamilyMembers,
        },
      },
      geoLocation: form5Data?.geoLocation  ?{
        create: [form5Data.geoLocation],
      } :  undefined,
      confirmation: modifiedCofirmation ? {
        createMany: {
          data: modifiedCofirmation[0],
        },
      } :  undefined,
      financialRecord: form4Data?.financialRecord ? {
        createMany: {
          data: form4Data.financialRecord,
        },
      } : undefined,
      familyLoss:modifiedFamilyLoss ?  {
        createMany: {
          data: modifiedFamilyLoss,
        },
      } : undefined,
      otherInformationAboutDisabledPerson:{
        create: [otherInformationForm],
      },  
    };
    const disablePersonInput: Prisma.DisabledPersonCreateInput = {
      firstName: disabledPerson.firstName,
      civilStatus: disabledPerson.civilStatus,
      dob: transformDate(disabledPerson.dob),
      gender: disabledPerson.gender,
      lastName: disabledPerson.lastName,
      nicNumber: disabledPerson.nicNumber,
      phoneNumber: disabledPerson.phoneNumber,
      profileImage: disabledPerson.profileImage,
      disabilityInformation: modifiedDisabledPerson
        ? {
            createMany: {
              data: modifiedDisabledPerson,
            },
          }
        : undefined,
      assessedNeed: form4Data?.assessedNeed
        ? {
            create: [form4Data.assessedNeed],
          }
        : undefined,
      identifiedIssue: form5Data?.identifiedIssue
        ? { create: [form5Data.identifiedIssue] }
        : undefined,
      generalInformation: {
        connect: {
          codeNo: form1Data.codeNo,
        },
      },
    };
    const generalInformation =
      await generalInformationService.createGeneralInformation(
        generalInformationInput
      );
    const disablePerson = await disabledPersonService.create(
      disablePersonInput
    );
    if (toolsAreUsed && disablePerson.disabilityInformation) {
      const newToolsAreUsed = await createToolsUsedService({
        ...toolsAreUsed[0],
        disabilityInformation: {
          connect: { id: disablePerson.disabilityInformation[0].id },
        },
      });
    }

    res.status(200).json({ message: "Created Successfully" });
  } catch (error: any) {
    console.log(error, "error");
    res.status(500).json(error.message);
  }
};
const updateFormData = async (req: Request, res: Response) => {
  try {
    const { id, form1Data, form2Data, form3Data, form4Data, form5Data } =
      submitFormSchema.parse(req.body);
      console.log(form5Data, "form3Data");
    const generalInformationId = id;
    const { address, informationProvider, familyMembers, ...rest } = form1Data;
    const { disabledPerson, ...otherInfo1 } = form2Data;
    const existingGeneralInformation =
      await generalInformationService.getGeneralInformationById(id ?? -1);
    if (id) {
      const updatedGernealInfomation =
        await generalInformationService.updateGeneralInformation(
          { ...rest, evaluationDate: transformDate(rest.evaluationDate) },
          id
        );
    }
    if (address.id) {
      const updatedAddress = await updateAddressService(address.id, address);
    }
    if (informationProvider && informationProvider.id) {
      const updatedInformationProvider = await updateInformationProviderService(
        existingGeneralInformation.informationProvider[0].id,
        { ...informationProvider, dob: informationProvider.dob ? transformDate(informationProvider.dob): undefined }
      );
    }
    const existingfamilymemberId = existingGeneralInformation.familyMembers.map(
      (item) => {
        return item.id;
      }
    );
    const providedFamilyId = familyMembers.map(
      (item) => item.id
    );

    const notMatchedId = existingfamilymemberId.filter((item)=>!providedFamilyId.includes(item ?? 0));
    const removedFamilyMember = notMatchedId.forEach((item)=>{
      return deleteFamilyMemberService(item ?? 0)
    })

    familyMembers.forEach(async (item) => {
      if (existingfamilymemberId.includes(item.id ?? 0)) {
        const modified = updateFamilyMemberService(item.id ?? 0, {
          ...item,
          dob: item.dob ? transformDate(item.dob) :  undefined,
        });
      } else {
        const { id, ...data } = item;

        const modified = await createFamilyMemberService({
          ...data,
          dob: data.dob ? transformDate(data.dob) : undefined,
          generalInformation: { connect: { id: generalInformationId ?? 0 } },
        });
        
      }
    });
    const exisitngDisabledPerson = existingGeneralInformation.disabledPerson;
    if (disabledPerson.id) {
      const { disabilityInformation, assessedNeed, identifiedIssue, ...input } =
        disabledPerson;
      const updatedDisabledPerson = await disabledPersonService.update(
        { ...input, dob: transformDate(input.dob) },
        disabledPerson.id
      );
      const existingDisablilityId =
        exisitngDisabledPerson[0].disabilityInformation.map((item) => item.id);
      if (disabilityInformation) {
        const providedDisableId = disabilityInformation.map(
          (item) => item.id
        );
        const notMatchedId = existingDisablilityId.filter((item)=>!providedDisableId.includes(item ?? 0));
        const removedFamilyMember = notMatchedId.forEach((item)=>{
          return deleteDisablityInformationService(item ?? 0) 
        })
        disabilityInformation.forEach(async (item) => {
          if (item.id && existingDisablilityId.includes(item.id)) {
            const { toolsAreUsed, ...input } = item;
            const modified = await updateDisablityInformationService(
              item.id,
              input
            );
            const existingToolsId = (
              await getToolsUsedService(
                { disablityInformationId: modified.id },
                10,
                0
              )
            ).map((item) => item.id);
      
            if (
              toolsAreUsed?.id &&
              existingToolsId.includes(toolsAreUsed?.id)
            ) {
              const modifiedTools = await updateToolsUsedService(
                toolsAreUsed?.id,
                toolsAreUsed
              );
            } else if (toolsAreUsed) {
              const { id, ...rest } = toolsAreUsed;
              const tools = await createToolsUsedService({
                ...rest,
                disabilityInformation: { connect: { id: modified.id } },
              });
            }
          } else {
            const { id, toolsAreUsed, ...input } = item;
            const modified = await createDisablityInformationService({
              ...input,
              disabledPerson: { connect: { id: exisitngDisabledPerson[0].id } },
            });
            if (toolsAreUsed) {
              const { id, ...data } = toolsAreUsed;
              const modifiedTools = await createToolsUsedService({
                ...data,
                disabilityInformation: { connect: { id: modified.id } },
              });
            }
          }
        });
      }
      const assessedNeedId = existingGeneralInformation.disabledPerson.map((item)=> {
        return item.assessedNeed.map(i=>i.id)
      })


      if (assessedNeed?.id && assessedNeedId.flat().includes(assessedNeed.id)) {
        const modified = await updateAssitanceDetails(
          assessedNeed.id,
          assessedNeed
        );
      }else if(form4Data?.assessedNeed){
        console.log("here")
  
        const {id, ...rest} = form4Data?.assessedNeed;
        const modified = await createAssitanceDetails({...rest, disabledPerson:{connect:{id :exisitngDisabledPerson[0].id}}});
      }
    }
    if (form3Data?.businessPlan.id) {
      const modified = await updateBusinessPlan(form3Data?.businessPlan.id, form3Data?.businessPlan);
    }else if(form3Data?.businessPlan){
      const modified = await createBusinessPlan({...form3Data?.businessPlan, generalInformation:{connect:{id:generalInformationId}}})
    }
    const existingCapitalId = existingGeneralInformation.capitalRecord.map(
      (item) => item.id
    );
    const providedCapitalId = form3Data?.capitalRecord.map(
      (item) => item.id
    );
const unmatchedId = existingCapitalId?.filter((item)=>!providedCapitalId?.includes(item ?? 0));
const removedCapitalRecord = unmatchedId?.forEach((item)=>{
  return deleteCapitalDetailsService(item ?? 0)
})
    form3Data?.capitalRecord?.forEach(async (item) => {
      if (item.id && existingCapitalId.includes(item.id)) {
        const modified = await updateCaptialDetailsService(item.id, item);
      } else {
        const { id, ...rest } = item;
        const modified = await createCapitalDetailsService({
          ...rest,
          generalInformation: { connect: { id: generalInformationId } },
        });
      }
    });
    const existingfinancialId = existingGeneralInformation.financialRecord.map(
      (item) => item.id
    );
    const providedFinancialId = form4Data?.financialRecord.map(
      (item) => item.id
    );
    const notMatchedFinancialId = existingfinancialId.filter((item)=>!providedFinancialId?.includes(item ?? 0));
    const removedFinancial = notMatchedFinancialId?.forEach((item)=>{
      return deleteFinancialRecordService(item ?? 0)
    })
    form4Data?.financialRecord.forEach(async (item) => {
      if (item.id && existingfinancialId.includes(item.id)) {
        const modified = await updateFinancialRecordService(item.id, item);
      } else {
        const { id, ...rest } = item;
        const modified = await createFinancialRecordService({
          ...rest,
          generalInformation: { connect: { id: generalInformationId } },
        });
      }
    });
    if (form4Data?.assessedNeed?.id) {
      const modified = await updateAssitanceDetails(
        form4Data?.assessedNeed.id,
        form4Data?.assessedNeed
      );
    }
    const identifiedIssueId = await existingGeneralInformation.disabledPerson[0].identifiedIssue.map(item => item.id)
    
  
    if (form5Data?.identifiedIssue?.id && identifiedIssueId.includes(form5Data.identifiedIssue.id)) {
      const modified = await updateIdentifiedIssues(
        form5Data?.identifiedIssue.id,
        form5Data?.identifiedIssue
      );
    }else if(form5Data?.identifiedIssue) {
      const {id,createdAt, updatedAt, ...rest} =  form5Data.identifiedIssue
      const modified = await createIdentifiedIssues({...rest, disabledPerson:{connect:{id: disabledPerson.id}}})
    }
    const existingFamilylossId = existingGeneralInformation.familyLoss.map(
      (item) => item.id
    );
    const providedFamilyLossId = form5Data?.familyLoss.map(
      (item) => item.id
    );
    
    const notMatchedFamilyLossId = existingFamilylossId.filter((item)=>!providedFamilyLossId?.includes(item ?? 0));
    const removedFamilyLoss = notMatchedFamilyLossId?.forEach((item)=>{
      return deleteFamilyLoseService(item ?? 0)
    })
    form5Data?.familyLoss.forEach(async (item) => {
      if (item.id && existingFamilylossId.includes(item.id)) {
        const modified = await updateFamilyLoseService(item.id, {
          ...item,
          incidentDate: transformDate(item.incidentDate),
        });
      } else {
        const { id, ...rest } = item;
        const modified = await createFamilyLoseService({
          ...{ ...rest, incidentDate: transformDate(rest.incidentDate) },
          generalInformation: { connect: { id: generalInformationId } },
        });
      }
    });
    const externalSupportId = existingGeneralInformation.externalSupport.map(
      (item) => item.id
    );
    const providedSupportId = form5Data?.externalSupport.map(
      (item) => item.id
    );
    const notMatchedExternalSupportId = externalSupportId.filter((item)=>!providedSupportId?.includes(item ?? 0));
    const removedExternal = notMatchedExternalSupportId?.forEach((item)=>{
      return deleteExternalSupportService(item ?? 0)
    })

    form5Data?.externalSupport.forEach(async (item) => {
      if (item.id && externalSupportId.includes(item.id)) {
        const modified = await updateExternalSupportService(item.id, {
          ...item,
          dateReceived: item.dateReceived ? transformDate(item.dateReceived ): undefined,
        });
      } else {
        const { id, ...rest } = item;
        const modified = await createExternalSupportService({
          ...rest,
          dateReceived: item.dateReceived ? transformDate(item.dateReceived ): undefined,
          generalInformation: { connect: { id: generalInformationId } },
        });
      }
    });
    const geoId = existingGeneralInformation.geoLocation.map(item=> item.id)
   
    if (form5Data?.geoLocation.id && geoId.includes(form5Data.geoLocation.id)) {
      const modified = await updateGeoLocationService(
        form5Data?.geoLocation.id,
        form5Data?.geoLocation
      );
    }else if (form5Data?.geoLocation){
      const{id, ...rest} = form5Data.geoLocation
      const modified = await createGeoLocationService({...rest, generalInformation: {connect:{id: generalInformationId}}})
    }
    const confirmationId = existingGeneralInformation.confirmation.map(
      (item) => item.id
    );
    form5Data?.confirmation.forEach(async (item) => {
      if (item.id && confirmationId.includes(item.id)) {
        const modified = await updateConfirmationService(item.id, {
          ...item,
          confirmDate: transformDate(item.confirmDate),
        });
      } else {
        const { id, ...rest } = item;
        const modified = await createConfirmationService({
          ...rest,
          confirmDate: transformDate(item.confirmDate),
          generalInformation: { connect: { id: generalInformationId } },
        });
      }
    });
    const otherInfo = await getOtherInformationService(
      { generalInformationId },
      10,
      0
    );
    
    if (otherInfo.length > 0) {
      
     const { businessPlan, capitalRecord, ...oterInfo2 } = form3Data ??   {
      businessPlan:[],capitalRecord:[], otherInformation:[]
     }
      const { financialRecord, assessedNeed, ...otherInfo3 } = form4Data ?? {
      financialRecord:[], assessedNeed : [], otherInformation:[]
      };
    const {
      identifiedIssue,
      familyLoss,
      externalSupport,
      geoLocation,
      confirmation,
      ...otherInfo4
    } = form5Data ?? {
    
    identifiedIssue:[],
    familyLoss:[],
    externalSupport:[],
    geoLocation:[],
    confirmation:[],
    otherInformation:[]};
    const updatedOtherInfo = await updateOtherInformationService(
      otherInfo[0].id,
      {
        ...otherInfo1.otherInformations,
        ...oterInfo2.otherInformation,
        ...otherInfo3.otherInformation,
        ...otherInfo4.otherInformation,
      }
    );
  }else{
    const otherInformationForm = {
      ...form2Data.otherInformations,
      ...(form3Data?.otherInformation ? form3Data?.otherInformation:{
        movement: "",
            selfCare: "",
            educationQualifications: "",
      }),
      ...form4Data?.otherInformation,
      ...form5Data?.otherInformation,
    };
    const modified = await createOtherInformationService({...otherInformationForm, generalInformation:{connect:{id: generalInformationId}}})
  }
    
    res.status(200).json({ message: "updated successfully" });
  } catch (error) {
    console.log(error, "error");
    res.status(400).json(error);
  }
};
export const submitFormController = {
  submitFormData,
  updateFormData,
};
