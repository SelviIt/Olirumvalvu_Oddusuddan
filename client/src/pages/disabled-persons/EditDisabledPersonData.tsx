import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Loader from "../../components/Loader";
import PageWrapper from "../../components/PageWrapper";
import Stepper from "../../components/Stepper";
import { useFetchByParams } from "../../hooks/useFetchByParams";
import { useForm1Store } from "../../store/form1Store";
import { useForm2Store } from "../../store/form2Store";
import { useForm3Store } from "../../store/form3Strore";
import { useForm4Store } from "../../store/form4Store";
import { useForm5Store } from "../../store/form5Store";
import {
  Form1Data,
  Form2Data,
  Form3Data,
  Form4Data,
  Form5Data,
  GeneralInformation,
} from "../../types";
import { formatDateInput } from "../../utils";
import { Form1 } from "./components/Form1";
import { Form2 } from "./components/Form2";
import { Form3 } from "./components/Form3";
import { Form4 } from "./components/Form4";
import { Form5 } from "./components/Form5";
import toast from "react-hot-toast";
import { useAuthStore } from "../../store/authStore";
import { useSubmitForm } from "../../store/submitFormStore";

const EditDisabledPersonData = () => {
  const { codeNo } = useParams();
  const { data } = useFetchByParams<GeneralInformation>({
    endpoint: "general-Informations/getByCodeNo",
    params: {
      codeNo: codeNo!,
    },
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [hasFormFilled, setHasFormFilled] = useState(false);

  const form1Data = useForm1Store((state) => state.form1Data);
  const form2Data = useForm2Store((state) => state.form2Data);
  const form3Data = useForm3Store((state) => state.form3Data);
  const form4Data = useForm4Store((state) => state.form4Data);
  const form5Data = useForm5Store((state) => state.form5Data);

  const setForm1Data = useForm1Store((state) => state.setForm1Data);
  const setForm2Data = useForm2Store((state) => state.setForm2Data);
  const setForm3Data = useForm3Store((state) => state.setForm3Data);
  const setForm4Data = useForm4Store((state) => state.setForm4Data);
  const setForm5Data = useForm5Store((state) => state.setForm5Data);
  const resetForm1Data = useForm1Store((state) => state.resetForm1);
  const resetForm2Data = useForm2Store((state) => state.resetForm2);
  const resetForm3Data = useForm3Store((state) => state.resetForm3);
  const resetForm4Data = useForm4Store((state) => state.resetForm4);
  const resetForm5Data = useForm5Store((state) => state.resetForm5);

  useEffect(() => {
    if (data) {
      const form1Data: Form1Data = {
        codeNo: data.codeNo ?? "",
        groupName: data.groupName ?? "",
        evaluationDate: data.evaluationDate
          ? formatDateInput(data.evaluationDate as string)
          : "",
        evaluatorName: data.evaluatorName ?? "",
        headOfHousehold: data.headOfHousehold ?? "",
        address: data.address?.[0]
          ? {
              id: data.address[0].id as number,
              district: data.address[0].district || "",
              dsDivision: data.address[0].dsDivision || "",
              gsDivision: data.address[0].gsDivision || "",
              addressDescription: data.address[0].addressDescription || "",
              phoneNumber: data.address[0].phoneNumber || "",
            }
          : {
              id: 0,
              district: "",
              dsDivision: "",
              gsDivision: "",
              addressDescription: "",
              phoneNumber: "",
            },
        informationProvider: data.informationProvider?.[0]
          ? {
              id: data.informationProvider[0].id as number,
              providerName: data.informationProvider[0].providerName || "",
              relationship: data.informationProvider[0].relationship || "",
              gender: data.informationProvider[0].gender || "",
              dob: data.informationProvider[0].dob
                ? formatDateInput(data.informationProvider[0].dob as string)
                : "",
              nicNumber: data.informationProvider[0].nicNumber || "",
              civilStatus: data.informationProvider[0].civilStatus || "",
            }
          : {
              id: 0,
              providerName: "",
              relationship: "",
              gender: "",
              dob: "",
              nicNumber: "",
              civilStatus: "",
            },
        familyMembers:
          Array.isArray(data.familyMembers) && data.familyMembers.length
            ? data.familyMembers.map((member) => ({
                id: member.id || 0,
                firstName: member.firstName || "",
                lastName: member.lastName || "",
                relationship: member.relationship || "",
                gender: member.gender || "",
                dob: member.dob ? formatDateInput(member.dob as string) : "",
                profession: member.profession || "",
                civilStatus: member.civilStatus || "",
              }))
            : [],
      };

      const disabledPersonData = data.disabledPerson?.[0] || {};
      const otherInformationAboutDisabledPerson =
        data.otherInformationAboutDisabledPerson[0] || {};

      const form2Data: Form2Data = {
        disabledPerson: {
          id: disabledPersonData.id as number,
          firstName: disabledPersonData.firstName || "",
          lastName: disabledPersonData.lastName || "",
          dob: disabledPersonData.dob
            ? formatDateInput(disabledPersonData.dob as string)
            : "",
          profileImage: disabledPersonData.profileImage || "",
          nicNumber: disabledPersonData.nicNumber || "",
          civilStatus: disabledPersonData.civilStatus || "",
          phoneNumber: disabledPersonData.phoneNumber || "",
          gender: disabledPersonData.gender || "",
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-expect-error
          disabilityInformation: Array.isArray(
            disabledPersonData.disabilityInformation
          )
            ? disabledPersonData.disabilityInformation.map((info) => ({
                id: info.id as number,
                disabilityType: info.disabilityType || "",
                explainTypeOfDisability: info.explainTypeOfDisability || "",
                reasonOfDisability: info.reasonOfDisability || "",
                yearOfDisability: info.yearOfDisability
                  ? formatDateInput(info.yearOfDisability as string)
                  : "",
                vulnerablePart: info.vulnerablePart || "",
                toolsAreUsed:
                  Array.isArray(info.toolsAreUsed) && info.toolsAreUsed.length
                    ? {
                        id: info.toolsAreUsed[0].id as number,
                        toolName: info.toolsAreUsed[0].toolName || [],
                        notes: info.toolsAreUsed[0].notes || "",
                      }
                    : {
                        id: 0,
                        notes: "",
                        toolName: [],
                      },
              }))
            : {},
          createdAt: disabledPersonData.createdAt || "",
          updatedAt: disabledPersonData.updatedAt || "",
        },
        otherInformations: {
          earningBeforeDisability:
            otherInformationAboutDisabledPerson.earningBeforeDisability || "",
          earningCurrently:
            otherInformationAboutDisabledPerson.earningCurrently || "",
          futurePlan: otherInformationAboutDisabledPerson.futurePlan || "",
        },
      };

      const businessPlan = data.businessPlan[0] ?? {};

      const form3Data: Form3Data = {
        businessPlan: businessPlan,
        capitalRecord: Array.isArray(data.capitalRecord)
          ? data.capitalRecord.map((record) => ({
              id: record.id || 0,
              capitalMainType: record.capitalMainType || "",
              capitalType: record.capitalType || "",
              capitalDetails: record.capitalDetails || "",
              capitalCount: record.capitalCount || "",
              notes: record.notes || "",
              createdAt: record.createdAt || "",
              updatedAt: record.updatedAt || "",
            }))
          : [],
        otherInformation: {
          movement: otherInformationAboutDisabledPerson.movement || "",
          selfCare: otherInformationAboutDisabledPerson.selfCare || "",
          educationQualifications:
            otherInformationAboutDisabledPerson.educationQualifications || "",
          technologySkills:
            otherInformationAboutDisabledPerson.technologySkills || "",
          financialAccountingSkills:
            otherInformationAboutDisabledPerson.financialAccountingSkills || "",
          marketingSkills:
            otherInformationAboutDisabledPerson.marketingSkills || "",
          experience: otherInformationAboutDisabledPerson.experience || "",
          explainExperience:
            otherInformationAboutDisabledPerson.explainExperience || "",
          personality: otherInformationAboutDisabledPerson.personality || "",
        },
      };

      const form4Data: Form4Data = {
        otherInformation: {
          mindObstacle: otherInformationAboutDisabledPerson.mindObstacle || "",
          environment: otherInformationAboutDisabledPerson.environment || "",
          identifiedFacilitiesImprove:
            otherInformationAboutDisabledPerson.identifiedFacilitiesImprove ||
            "",
          planForImprovement:
            otherInformationAboutDisabledPerson.planForImprovement || "",
        },
        financialRecord: Array.isArray(data.financialRecord)
          ? data.financialRecord.map((record) => ({
              id: record.id || 0,
              incomeExpence: record.incomeExpence || "",
              inExDescription: record.inExDescription || "",
              amount: record.amount || "",
              monthOfYear: record.monthOfYear || "",
              who: record.who || "",
              createdAt: record.createdAt || "",
              updatedAt: record.updatedAt || "",
            }))
          : [],
        assessedNeed:
          Array.isArray(disabledPersonData.assessedNeed) &&
          disabledPersonData.assessedNeed.length > 0
            ? {
                id: disabledPersonData.assessedNeed[0].id as number,
                movingEquipment:
                  disabledPersonData.assessedNeed[0].movingEquipment || "",
                alternativeToDailyActivities:
                  disabledPersonData.assessedNeed[0]
                    .alternativeToDailyActivities || "",
                homeModifications:
                  disabledPersonData.assessedNeed[0].homeModifications || "",
                ownershipOfLand:
                  disabledPersonData.assessedNeed[0].ownershipOfLand || "",
                typeOfHouse:
                  disabledPersonData.assessedNeed[0].typeOfHouse || "",
                charactorOfStools:
                  disabledPersonData.assessedNeed[0].charactorOfStools || "",
                drinkingWater:
                  disabledPersonData.assessedNeed[0].drinkingWater || "",
                durationForDrinkingWater:
                  disabledPersonData.assessedNeed[0].durationForDrinkingWater ||
                  "",
                electricityFacility:
                  disabledPersonData.assessedNeed[0].electricityFacility || "",
                modificationInInstruments:
                  disabledPersonData.assessedNeed[0]
                    .modificationInInstruments || "",
                trainingsSoftTechnicalSkills:
                  disabledPersonData.assessedNeed[0]
                    .trainingsSoftTechnicalSkills || "",
                helpNeededToBoostSelfConfidence:
                  disabledPersonData.assessedNeed[0]
                    .helpNeededToBoostSelfConfidence || "",
              }
            : {
                id: 0,
                movingEquipment: "",
                alternativeToDailyActivities: "",
                homeModifications: "",
                ownershipOfLand: "",
                typeOfHouse: "",
                charactorOfStools: "",
                drinkingWater: "",
                durationForDrinkingWater: "",
                electricityFacility: "",
                modificationInInstruments: "",
                trainingsSoftTechnicalSkills: "",
                helpNeededToBoostSelfConfidence: "",
              },
      };

      const form5Data: Form5Data = {
        externalSupport:
          Array.isArray(data.externalSupport) && data.externalSupport.length
            ? data.externalSupport
            : [],
        familyLoss:
          Array.isArray(data.familyLoss) && data.familyLoss.length
            ? data.familyLoss.map((loss) => ({
                id: loss.id || 0,
                typeOfLoss: loss.typeOfLoss || "",
                detailOfLoss: loss.detailOfLoss || "",
                amountDescription: loss.amountDescription || "",
                incidentDate: loss.incidentDate
                  ? formatDateInput(loss.incidentDate as string)
                  : "",
                reasonForLoss: loss.reasonForLoss || "",
                notes: loss.notes || "",
                receivedCompensation: loss.receivedCompensation || "",
                compensationDetails: loss.compensationDetails || "",
                createdAt: loss.createdAt || "",
                updatedAt: loss.updatedAt || "",
              }))
            : [],
        otherInformation: {
          identifiedNeeds:
            otherInformationAboutDisabledPerson.identifiedNeeds || "",
          notes: otherInformationAboutDisabledPerson.notes || "",
          moderatorComment:
            otherInformationAboutDisabledPerson.moderatorComment || "",
        },
        geoLocation:
          Array.isArray(data.geoLocation) && data.geoLocation.length
            ? {
                id: data.geoLocation[0].id as number,
                name: data.geoLocation[0].name || "",
                lat: data.geoLocation[0].lat || 0,
                lng: data.geoLocation[0].lng || 0,
                locationTakenViaPhone:
                  data.geoLocation[0].locationTakenViaPhone || "",
                createdAt: data.geoLocation[0].createdAt || "",
                updatedAt: data.geoLocation[0].updatedAt || "",
              }
            : {
                id: 0,
                name: "",
                lat: 0,
                lng: 0,
                locationTakenViaPhone: "",
              },
        confirmation:
          Array.isArray(data.confirmation) && data.confirmation.length
            ? data.confirmation.map((item) => ({
                ...item,
                confirmDate: item.confirmDate
                  ? formatDateInput(item.confirmDate as string)
                  : "",
              }))
            : [],
        identifiedIssue: {
          id: data.disabledPerson?.[0]?.identifiedIssue?.[0]?.id as number,
          vulnerablePart:
            data.disabledPerson?.[0]?.identifiedIssue?.[0]?.vulnerablePart ||
            "",
          explain:
            data.disabledPerson?.[0]?.identifiedIssue?.[0]?.explain || "",
          createdAt:
            data.disabledPerson?.[0]?.identifiedIssue?.[0]?.createdAt || "",
          updatedAt:
            data.disabledPerson?.[0]?.identifiedIssue?.[0]?.updatedAt || "",
        },
      };

      setForm1Data(form1Data);
      setForm2Data(form2Data);
      setForm3Data(form3Data);
      setForm4Data(form4Data);
      setForm5Data(form5Data);
      setIsLoading(false);
    }
    return () => {
      resetForm1Data();
      resetForm2Data();
      resetForm3Data();
      resetForm4Data();
      resetForm5Data();
    };
  }, [
    data,
    resetForm1Data,
    resetForm2Data,
    resetForm3Data,
    resetForm4Data,
    resetForm5Data,
    setForm1Data,
    setForm2Data,
    setForm3Data,
    setForm4Data,
    setForm5Data,
  ]);

  const updateSummaryForm = useSubmitForm((state) => state.updateSummaryForm);
  const token = useAuthStore((state) => state.accessToken);
  const submitForm = () => {
    if (form1Data && form2Data && form3Data && form4Data && form5Data) {
      const summaryForm = {
        id: data ? data.id : undefined,
        form1Data: { ...form1Data },
        form2Data,
        form3Data,
        form4Data,
        form5Data,
      };
      if (data?.id) {
        updateSummaryForm(summaryForm, token ?? "");
      } else {
        toast.error("Form ID not found");
      }
    } else {
      toast.error("Please fill all the forms..");
    }
  };

  const steps = [
    {
      label: "Form 1",
      component: (
        <Form1
          onSuccess={() => setCurrentStep(2)}
          form1Data={form1Data ?? undefined}
          setHasFormFilled={setHasFormFilled}
        />
      ),
    },
    {
      label: "Form 2",
      component: (
        <Form2
          onSuccess={() => setCurrentStep(3)}
          form2Data={form2Data ?? undefined}
          isEdit={true}
          setHasFormFilled={setHasFormFilled}
        />
      ),
    },
    {
      label: "Form 3",
      component: (
        <Form3
          onSuccess={() => setCurrentStep(4)}
          form3Data={form3Data ?? undefined}
          setHasFormFilled={setHasFormFilled}
        />
      ),
    },
    {
      label: "Form 4",
      component: (
        <Form4
          onSuccess={() => setCurrentStep(5)}
          form4Data={form4Data ?? undefined}
          setHasFormFilled={setHasFormFilled}
        />
      ),
    },
    {
      label: "Form 5",
      component: (
        <Form5
          form5Data={form5Data ?? undefined}
        />
      ),
    },
  ];

  return (
    <PageWrapper title="Edit Persons Details">
      {isLoading ? (
        <Loader />
      ) : (
        <Stepper
          steps={steps}
          currentStep={currentStep}
          onStepChange={setCurrentStep}
          submitForm={submitForm}
          haveFormFilled={hasFormFilled}
        />
      )}
    </PageWrapper>
  );
};

export default EditDisabledPersonData;
