import React, { useEffect } from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import Checkbox from "../../../components/forms/Checkbox";
import DatePicker from "../../../components/forms/DatePicker";
import Input from "../../../components/forms/Input";
import Radio from "../../../components/forms/Radio";
import Select from "../../../components/forms/Select";
import Textarea from "../../../components/forms/Textarea";
import MapComponent from "../../../components/MapComponent";
import SignaturePadComponent from "../../../components/SignaturePad";
import { useDropdownOptions } from "../../../hooks/useDropdownOptions";
import { usePreventUnload } from "../../../hooks/usePreventUnload";
import { useForm5Store } from "../../../store/form5Store";
import { ExternalSupport, FamilyLoss, Form5Data } from "../../../types";
import { formatDateInput, hasFieldFilled, hasObject } from "../../../utils";
import Alert from "../../../components/Alert";
import { useAuthStore } from "../../../store/authStore";
import { Role } from "../../users/types";
import { ConfirmerType } from "../types";

const confimationLabel = [
  "மேலே கூறப்பட்ட தகவல்கள் யாவும் உண்மை என உறுதிபடுத்துகின்றேன்",
  "மேலே சேகரிக்கப்பட்ட தகவல்கள் யாவும் உண்மை என உறுதிபடுத்து கின்றேன்",
  "இதனை உறுதிப்படுத்துகின்றேன் (திட்ட உத்தியோகத்தர்)",
];

interface Prop {
  onSuccess?: () => void;
  form5Data?: Form5Data;
  setHasFormFilled?: React.Dispatch<React.SetStateAction<boolean>>;
}

const FamilyLossTable = () => {
  const form5Data = useForm5Store((state) => state.form5Data);

  const selectFamilyLoss = useForm5Store((state) => state.selectFamilyLoss);
  const deleteFamilyLoss = useForm5Store((state) => state.deleteFamilyLoss);
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse border border-gray-200">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-primary px-4 py-2">#</th>
            <th className="border border-primary px-4 py-2">இழப்பின் வகை</th>
            <th className="border border-primary px-4 py-2">இழப்பின் விவரம்</th>
            <th className="border border-primary px-4 py-2">தொகை விளக்கம்</th>
            <th className="border border-primary px-4 py-2">
              இடம்பெற்ற திகதி{" "}
            </th>
            <th className="border border-primary px-4 py-2">
              இழப்பிற்கான காரணம்
            </th>
            <th className="border border-primary px-4 py-2">குறிப்பு</th>
            <th className="border border-primary px-4 py-2">
              இழப்பீடு பெறப்பட்டதா
            </th>
            <th className="border border-primary px-4 py-2">இழப்பீடு விவரம்</th>
            <th className="border border-primary px-4 py-2">நடவடிக்கை</th>
          </tr>
        </thead>
        <tbody>
          {form5Data?.familyLoss && form5Data?.familyLoss?.length > 0 ? (
            form5Data?.familyLoss?.map((member, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="border border-primary px-4 py-2 text-center">
                  {index + 1}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.typeOfLoss}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.detailOfLoss}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.amountDescription}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.incidentDate
                    ? formatDateInput(member.incidentDate as string)
                    : ""}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.reasonForLoss}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.notes}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.receivedCompensation}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.compensationDetails}
                </td>

                <td className="border border-primary px-4 py-2 text-center">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      selectFamilyLoss(index);
                    }}
                    className="text-blue-600 hover:underline mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      deleteFamilyLoss(index);
                    }}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={10}
                className="border border-primary px-4 py-2 text-center text-gray-900"
              >
                No Information Added Yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
const ExternalSuportTable = () => {
  const form5Data = useForm5Store((state) => state.form5Data);

  const selectExternalSupport = useForm5Store(
    (state) => state.selectExternalSupport
  );
  const deleteExternalSupport = useForm5Store(
    (state) => state.deleteExternalSupport
  );

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse border border-gray-200">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-primary px-4 py-2">#</th>
            <th className="border border-primary px-4 py-2">அமைப்பின் வகை</th>
            <th className="border border-primary px-4 py-2">அமைப்பின் பெயர்</th>
            <th className="border border-primary px-4 py-2">பெற்ற உதவி வகை</th>
            <th className="border border-primary px-4 py-2">
              பொருள் விளக்கம்{" "}
            </th>
            <th className="border border-primary px-4 py-2">பெற்ற திகதி</th>
            <th className="border border-primary px-4 py-2">குறிப்புகள்</th>
            <th className="border border-primary px-4 py-2">நடவடிக்கை</th>
          </tr>
        </thead>
        <tbody>
          {form5Data?.externalSupport &&
          form5Data?.externalSupport?.length > 0 ? (
            form5Data?.externalSupport.map((member, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="border border-primary px-4 py-2 text-center">
                  {index + 1}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.organizationType}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.organizationName}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.typeOfAssistance}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.itemDescription}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.dateReceived
                    ? formatDateInput(member.dateReceived as string)
                    : ""}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.notes}
                </td>

                <td className="border border-primary px-4 py-2 text-center">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      selectExternalSupport(index);
                    }}
                    className="text-blue-600 hover:underline mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      deleteExternalSupport(index);
                    }}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={9}
                className="border border-primary px-4 py-2 text-center text-gray-900"
              >
                No Information Added Yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

const FamilyLossForm: React.FC = () => {
  const familyLoss = useForm5Store((state) => state.familyLoss);
  const updateFamilyLoss = useForm5Store((state) => state.updateFamilyLoss);
  const addFamilyLoss = useForm5Store((state) => state.addFamilyLoss);
  const resetFamilyLoss = useForm5Store((state) => state.resetFamilyLoss);
  const {
    register,
    watch,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FamilyLoss>({
    values: familyLoss
      ? familyLoss
      : {
          detailOfLoss: "",
          incidentDate: "",
          reasonForLoss: "",
          receivedCompensation: "",
          typeOfLoss: "",
          amountDescription: "",
          compensationDetails: "",
          notes: "",
        },
  });

  const typeOfLoss = watch(`typeOfLoss`);

  const {
    options: typeOfLossOptions,
    isLoading: isLoadingTypeOfLossOptions,
    isError: isErrorTypeOfLossOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "இழப்பு வகை",
    },
  });
  const onSubmit = (data: FamilyLoss) => {
    if (familyLoss) {
      updateFamilyLoss(data);
    } else {
      addFamilyLoss(data);
    }
    resetFamilyLoss();
    reset({
      detailOfLoss: "",
      incidentDate: "",
      reasonForLoss: "",
      receivedCompensation: "",
      typeOfLoss: "",
      amountDescription: "",
      compensationDetails: "",
      notes: "",
    });
  };

  const {
    options: detailOfLossOptions,
    isLoading: isLoadingDetailOfLossOptions,
    isError: isErrorDetailOfLossOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "விவரம் (இழப்பு வகை)",
      filterType: typeOfLoss ? typeOfLoss.toString() : undefined,
    },
  });

  const {
    options: relationshipOptions,
    isLoading: isLoadingRelationshipOptions,
    isError: isErrorRelationshipOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "உறவுமுறை",
    },
  });

  const {
    options: reasonForLossOptions,
    isLoading: isLoadingReasonForLossOptions,
    isError: isErrorReasonForLossOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "இழப்புக்குக் காரணம்",
    },
  });

  const isFormFilled = hasFieldFilled(watch());

  return (
    <>
      <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 p-1 rounded-md`}>
        <Select
          register={register}
          name={`typeOfLoss`}
          error={errors.typeOfLoss}
          label="இழப்பின் வகை"
          rules={{
            required: true,
          }}
          options={typeOfLossOptions}
          loading={isLoadingTypeOfLossOptions}
          fetchError={isErrorTypeOfLossOptions}
        />

        {typeOfLoss === "உயிரிழப்பு" || typeOfLoss === "காணாமல் போனவர்" ? (
          <Select
            register={register}
            name={`detailOfLoss`}
            error={errors.detailOfLoss}
            label="இழப்பின் விவரம்"
            rules={{
              required: true,
            }}
            options={relationshipOptions}
            loading={isLoadingRelationshipOptions}
            fetchError={isErrorRelationshipOptions}
          />
        ) : (
          <Select
            register={register}
            name={`detailOfLoss`}
            error={errors.detailOfLoss}
            label="இழப்பின் விவரம்"
            rules={{
              required: true,
            }}
            options={detailOfLossOptions}
            loading={isLoadingDetailOfLossOptions}
            fetchError={isErrorDetailOfLossOptions}
          />
        )}
        <Input
          register={register}
          name={`amountDescription`}
          error={errors.amountDescription}
          placeholder="Amount Description"
          label="தொகை விளக்கம்"
        />
        <DatePicker
          register={register}
          name={`incidentDate`}
          error={errors.incidentDate}
          label="இடம்பெற்ற திகதி"
          rules={{
            required: true,
          }}
        />
        <Select
          register={register}
          name={`reasonForLoss`}
          error={errors.reasonForLoss}
          label="இழப்பிற்கான காரணம்"
          rules={{
            required: true,
          }}
          options={reasonForLossOptions}
          loading={isLoadingReasonForLossOptions}
          fetchError={isErrorReasonForLossOptions}
        />
        <Textarea
          register={register}
          name={`notes`}
          error={errors.notes}
          placeholder="Note"
          label="குறிப்பு"
        />
        <Radio
          register={register}
          name={`receivedCompensation`}
          error={errors.receivedCompensation}
          label="இழப்பீடு பெறப்பட்டதா"
          rules={{
            required: true,
          }}
          isRow
          options={[
            {
              label: "ஆம்",
              value: "ஆம்",
            },
            {
              label: "இல்லை",
              value: "இல்லை",
            },
          ]}
        />
        <Textarea
          register={register}
          name={`compensationDetails`}
          error={errors.compensationDetails}
          placeholder="Compensation Details"
          label="இழப்பீடு விவரம்"
        />
      </div>
      {isFormFilled ? (
        <Alert
          type="warning"
          message="Please click 'Add to list' or 'Save' button to store the data"
          className="mb-2"
        />
      ) : null}
      <div className="flex w-full items-end justify-end">
        <button
          type="button"
          onClick={handleSubmit(onSubmit)}
          className="bg-primary text-white py-2 px-4 rounded-md hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary-light"
        >
          {!familyLoss ? "Add to list" : "Save"}
        </button>
      </div>
    </>
  );
};

const ExternalSupportForm: React.FC = () => {
  const externalSupport = useForm5Store((state) => state.externalSupport);
  const addExternalSupport = useForm5Store((state) => state.addExternalSupport);
  const resetExternalSupport = useForm5Store(
    (state) => state.resetExternalSupport
  );
  const updateExternalSupport = useForm5Store(
    (state) => state.updateExternalSupport
  );
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
    watch,
  } = useForm<ExternalSupport>({
    values: externalSupport
      ? {
          ...externalSupport,
          dateReceived: formatDateInput(externalSupport.dateReceived as string),
        }
      : {
          dateReceived: "",
          itemDescription: "",
          notes: "",
          organizationName: "",
          organizationType: "",
          typeOfAssistance: "",
        },
  });

  const {
    options: organizationTypeOptions,
    isLoading: isLoadingOrganizationTypeOptions,
    isError: isErrorOrganizationTypeOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "அமைப்பு வகை",
    },
  });

  const onSubmit = (data: ExternalSupport) => {
    if (externalSupport) {
      updateExternalSupport(data);
    } else {
      addExternalSupport(data);
    }
    resetExternalSupport();
    reset({
      dateReceived: "",
      itemDescription: "",
      notes: "",
      organizationName: "",
      organizationType: "",
      typeOfAssistance: "",
    });
  };
  const {
    options: typeOfAssistanceOptions,
    isLoading: isLoadingTypeOfAssistanceOptions,
    isError: isErrortypeOfAssistanceOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "பெற்ற உதவிவகை",
    },
  });

  const isFormFilled = hasFieldFilled(watch());

  return (
    <>
      <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 p-1 rounded-md`}>
        <Select
          register={register}
          name={`organizationType`}
          error={errors.organizationType}
          label="அமைப்பின் வகை"
          rules={{
            required: true,
          }}
          options={organizationTypeOptions}
          loading={isLoadingOrganizationTypeOptions}
          fetchError={isErrorOrganizationTypeOptions}
        />
        <Input
          register={register}
          name={`organizationName`}
          error={errors.organizationName}
          placeholder="Organization Name"
          label="அமைப்பின் பெயர்"
          rules={{
            required: true,
          }}
        />
        <Select
          register={register}
          name={`typeOfAssistance`}
          error={errors.typeOfAssistance}
          label="பெற்ற உதவி வகை"
          rules={{
            required: true,
          }}
          options={typeOfAssistanceOptions}
          loading={isLoadingTypeOfAssistanceOptions}
          fetchError={isErrortypeOfAssistanceOptions}
        />
        <Textarea
          register={register}
          name={`itemDescription`}
          error={errors.itemDescription}
          placeholder="Item Description"
          label="பொருள் விளக்கம்"
        />
        <DatePicker
          register={register}
          name={`dateReceived`}
          error={errors.dateReceived}
          label="பெற்ற திகதி"
        />
        <Textarea
          register={register}
          name={`notes`}
          error={errors.notes}
          placeholder="Notes"
          label="குறிப்புகள்"
        />
      </div>
      {isFormFilled ? (
        <Alert
          type="warning"
          message="Please click 'Add to list' or 'Save' button to store the data"
          className="mb-2"
        />
      ) : null}
      <div className="flex w-full items-end justify-end">
        <button
          type="button"
          onClick={handleSubmit(onSubmit)}
          className="bg-primary text-white py-2 px-4 rounded-md hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary-light"
        >
          {!externalSupport ? "Add to list" : "Save"}
        </button>
      </div>
    </>
  );
};

export const Form5: React.FC<Prop> = (props: Prop) => {
  const methods = useForm<Form5Data>({
    defaultValues: props.form5Data
      ? props.form5Data
      : // {...props.form5Data, confirmation: [
        //   ...(props.form5Data.confirmation || []),
        //   {
        //     hasconfirmation: false,
        //     confirmerType: "திட்ட உத்தியோகத்தர்",
        //     confirmerName: "",
        //     confirmDate: new Date(),
        //     confirmerSignature: "",
        //   },
        // ],}
        {
          externalSupport: [
            {
              organizationType: "",
              organizationName: "",
              typeOfAssistance: "",
              itemDescription: "",
              dateReceived: new Date(),
              notes: "",
            },
          ],
          geoLocation: {
            name: "",
            lat: 0,
            lng: 0,
            locationTakenViaPhone: "",
          },
          otherInformation: {},
          familyLoss: [
            {
              typeOfLoss: "",
              detailOfLoss: "",
              amountDescription: "",
              incidentDate: new Date(),
              reasonForLoss: "",
              notes: "",
              receivedCompensation: "",
              compensationDetails: "",
            },
          ],
          confirmation: [
            {
              hasconfirmation: false,
              confirmerType: ConfirmerType.InformationProvider,
              confirmerName: "",
              confirmDate: new Date(),
              confirmerSignature: "",
            },
            {
              hasconfirmation: false,
              confirmerType: ConfirmerType.InformationCollector,
              confirmerName: "",
              confirmDate: new Date(),
              confirmerSignature: "",
            },
            // {
            //   hasconfirmation: false,
            //   confirmerType: "திட்ட உத்தியோகத்தர்",
            //   confirmerName: "",
            //   confirmDate: new Date(),
            //   confirmerSignature: "",
            // },
          ],
        },
    mode: "onChange",
    delayError: 500,
  });

  const session = useAuthStore((state) => state.session);
  const role = session?.roleName;

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors, isDirty, isValid },
  } = methods;

  const { fields: confirmationFields, append } = useFieldArray({
    control,
    name: "confirmation",
  });

  const reOrder: Record<ConfirmerType, number> = {
    [ConfirmerType.InformationProvider]: 0,
    [ConfirmerType.InformationCollector]: 1,
    [ConfirmerType.ProjectOfficer]: 2,
  };

  const sortedConfirmationFields = confirmationFields.sort((a, b) =>reOrder[a.confirmerType as ConfirmerType] - reOrder[b.confirmerType as ConfirmerType])

  useEffect(() => {
    if (hasObject(props.form5Data)) {
      const checkConfirmationType1 = sortedConfirmationFields?.some(
        (item) => item.confirmerType !== ConfirmerType.InformationProvider
      );
      const checkConfirmationType2 = sortedConfirmationFields?.some(
        (item) => item.confirmerType !== ConfirmerType.InformationCollector
      );
      if (!checkConfirmationType1) {
        append({
          hasconfirmation: false,
          confirmerType: ConfirmerType.InformationProvider,
          confirmerName: "",
          confirmDate: new Date(),
          confirmerSignature: "",
        });
      }
      if (!checkConfirmationType2) {
        append({
          hasconfirmation: false,
          confirmerType: ConfirmerType.InformationCollector,
          confirmerName: "",
          confirmDate: new Date(),
          confirmerSignature: "",
        });
      }
    }
  }, [append, sortedConfirmationFields, props.form5Data]);

  useEffect(() => {
    if (hasObject(props.form5Data) && role === Role.ADMIN) {
      const checkConfirmerType = sortedConfirmationFields.some(
        (item) => item.confirmerType === ConfirmerType.ProjectOfficer
      );
      if (!checkConfirmerType) {
        append({
          hasconfirmation: false,
          confirmerType: ConfirmerType.ProjectOfficer,
          confirmerName: "",
          confirmDate: new Date(),
          confirmerSignature: "",
        });
      }
    }
  }, [append, sortedConfirmationFields, props.form5Data, role]);

  usePreventUnload(isDirty);

  const setForm5Data = useForm5Store((state) => state.setForm5Data);
  const onSubmit = (data: Form5Data) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { familyLoss, externalSupport, ...rest } = data;
    setForm5Data({
      ...rest,
    });
    reset();
  };

  const {
    options: vulnerablePartOptions,
    isLoading: isLoadingVulnerablePartOptions,
    isError: isErrorVulnerablePartOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "பாதிக்கப்பட்ட பாகம்",
    },
  });

  useEffect(() => {
    if (!isLoadingVulnerablePartOptions) {
      reset(props.form5Data);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoadingVulnerablePartOptions]);

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* External Support Section */}
        <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
          வேறு அமைப்புகளூடாகப் பெறப்பட்ட உதவிகள் பற்றிய விவரம்
        </h2>
        <div className="space-y-4">
          <ExternalSupportForm />

          <ExternalSuportTable />
        </div>

        {/* Family Loss Section */}
        <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
          குடும்பத்தில் ஏற்பட்ட இழப்புகள் தொடர்பான விவரம்
        </h2>
        <div className="space-y-4">
          <FamilyLossForm />
        </div>

        <FamilyLossTable />
        {/* Other informations */}
        <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
          பரிந்துரை
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Textarea
            register={register}
            name="otherInformation.identifiedNeeds"
            error={errors.otherInformation?.identifiedNeeds}
            placeholder="Identified Needed"
            label="அடையாளம் காணப்பட்ட தேவை"
          />
          <Textarea
            register={register}
            name="otherInformation.notes"
            error={errors.otherInformation?.notes}
            placeholder="Notes"
            label="குறிப்புகள்"
          />
          <Input
            register={register}
            name="otherInformation.moderatorComment"
            error={errors.otherInformation?.moderatorComment}
            placeholder="Moderator Comment"
            label="மதிப்பீட்டாளர் கருத்து"
          />
        </div>
        {/* GeoLocation Section */}
        <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
          அமைவிடம்
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            register={register}
            name="geoLocation.name"
            error={errors.geoLocation?.name}
            placeholder="Location name"
            label="அமைவிடம்"
            rules={{
              required: true,
            }}
          />
          {/* Map */}
          <div className="col-span-2">
            <MapComponent setValue={setValue} />
          </div>
          <Radio
            register={register}
            name="geoLocation.locationTakenViaPhone"
            label="அமைவிடம் கையடக்க தொலைபேசி ஊடாக எடுக்கப்பட்டது"
            isRow
            rules={{
              required: true,
            }}
            options={[
              {
                label: "ஆம்",
                value: "ஆம்",
              },
              {
                label: "இல்லை",
                value: "இல்லை",
              },
            ]}
          />
        </div>
        {/* Confirmation */}
        {sortedConfirmationFields.map((item, index) => {
          const signature = watch(`confirmation.${index}.confirmerSignature`);
          return (
            <div key={item.id}>
              <Checkbox
                name={`confirmation.${index}.hasconfirmation`}
                error={errors.confirmation?.[index]?.hasconfirmation}
                register={register}
                label={confimationLabel[index]}
                rules={{
                  required: true,
                }}
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  register={register}
                  name={`confirmation.${index}.confirmerName`}
                  error={errors.confirmation?.[index]?.confirmerName}
                  placeholder="Confirmer Name"
                  label="உறுதிப்படுத்துபவர் பெயர்"
                  rules={{
                    required: true,
                  }}
                />
                <DatePicker
                  register={register}
                  name={`confirmation.${index}.confirmDate`}
                  error={errors.confirmation?.[index]?.confirmDate}
                  label="உறுதிப்படுத்தும் திகதி"
                  rules={{
                    required: true,
                  }}
                />

                {signature ? (
                  <div>
                    <label
                      htmlFor="name"
                      className="text-gray-900 flex items-center gap-2 text-sm font-normal leading-6"
                    >
                      கையொப்பம்
                    </label>
                    <div className="flex items-center gap-2">
                      <img
                        src={signature}
                        alt="signature"
                        className="h-[45px] w-full rounded-md border border-primary"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          setValue(
                            `confirmation.${index}.confirmerSignature`,
                            ""
                          );
                        }}
                        className="px-4 py-1 bg-red-500 text-white rounded-md text-sm hover:bg-red-600"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                ) : (
                  <SignaturePadComponent
                    height={100}
                    width={400}
                    name="கையொப்பம்"
                    setValue={setValue}
                    index={index}
                  />
                )}
              </div>
            </div>
          );
        })}
        {/* Identified Issues */}
        <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
          பாதிப்பு மற்றும் கவனிக்க வேண்டிய பகுதிகள்
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            register={register}
            name="identifiedIssue.vulnerablePart"
            error={errors.identifiedIssue?.vulnerablePart}
            label="பாதிக்கப்பட்ட பகுதி"
            options={vulnerablePartOptions}
            loading={isLoadingVulnerablePartOptions}
            fetchError={isErrorVulnerablePartOptions}
          />
          <Textarea
            register={register}
            name="identifiedIssue.explain"
            error={errors.identifiedIssue?.explain}
            placeholder="Explanation of the disablity"
            label="விளக்கம்"
          />
        </div>
        <div className="flex items-center justify-end">
          <button
            type="submit"
            disabled={!isValid}
            className="bg-primary text-white py-2 px-4 rounded-md disabled:bg-primary-light hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary-light"
          >
            Save Form
          </button>
        </div>
      </form>
    </FormProvider>
  );
};
