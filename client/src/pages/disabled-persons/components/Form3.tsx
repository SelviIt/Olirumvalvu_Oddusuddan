import { FormProvider, useForm } from "react-hook-form";
import Input from "../../../components/forms/Input";
import Select from "../../../components/forms/Select";
import Textarea from "../../../components/forms/Textarea";
import { useDropdownOptions } from "../../../hooks/useDropdownOptions";
import { usePreventUnload } from "../../../hooks/usePreventUnload";
import { CapitalRecord, Form3Data } from "../../../types";
import { useForm3Store } from "../../../store/form3Strore";
import React, { useEffect } from "react";
import { hasFieldFilled, hasObject } from "../../../utils";
import Alert from "../../../components/Alert";

interface Prop {
  onSuccess: () => void;
  form3Data?: Form3Data;
  setHasFormFilled?: React.Dispatch<React.SetStateAction<boolean>>;
}

const CapitalTable = () => {
  const form3Data = useForm3Store((state) => state.form3Data);

  const selectCapitalRecord = useForm3Store((state) => state.selectCapitalInfo);
  const deleteCapitalRecord = useForm3Store(
    (state) => state.deleteCaitalRecord
  );

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse border border-gray-200">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-primary px-4 py-2">#</th>
            <th className="border border-primary px-4 py-2">மூலதன வகை</th>
            <th className="border border-primary px-4 py-2">மூலதன விவரம்</th>
            <th className="border border-primary px-4 py-2">
              மூலதன வகை விளக்கம்
            </th>
            <th className="border border-primary px-4 py-2">
              அளவு, எண்ணிக்கை, தொகை{" "}
            </th>
            <th className="border border-primary px-4 py-2">குறிப்புகள்</th>
            <th className="border border-primary px-4 py-2">நடவடிக்கை</th>
          </tr>
        </thead>
        <tbody>
          {form3Data?.capitalRecord && form3Data?.capitalRecord?.length > 0 ? (
            form3Data?.capitalRecord.map((member, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="border border-primary px-4 py-2 text-center">
                  {index + 1}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.capitalMainType}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.capitalDetails ?? ""}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.capitalType ?? ""}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.capitalCount}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.notes}
                </td>

                <td className="border border-primary px-4 py-2 text-center">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      selectCapitalRecord(index);
                    }}
                    className="text-blue-600 hover:underline mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      deleteCapitalRecord(index);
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

const CapitalRecordForm: React.FC = () => {
  const capitalRecord = useForm3Store((state) => state.capitalRecord);
  const {
    register,
    watch,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CapitalRecord>({
    values: capitalRecord
      ? capitalRecord
      : {
          capitalCount: "",
          capitalDetails: "",
          capitalMainType: "",
          capitalType: "",
          notes: "",
        },
  });
  const addCapitalRecord = useForm3Store((state) => state.addCapitalRecord);
  const resetCaitalInfo = useForm3Store((state) => state.resetCapitalInfo);
  const updateCapitalRecord = useForm3Store(
    (state) => state.updateCapitalRecord
  );
  const capitalMainType = watch(`capitalMainType`);
  const capitalDetails = watch(`capitalDetails`);

  const {
    options: capitalMainTypeOptions,
    isLoading: isLoadingCapitalMainTypeOptions,
    isError: isErrorCapitalMainTypeOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "மூலதன வகை",
    },
  });

  const {
    options: capitalDetailsOptions,
    isLoading: isLoadingCapitalDetailsOptions,
    isError: isErrorCapitalDetailsOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "மூலதன விவரம்",
      filterType: capitalMainType ? capitalMainType.toString() : undefined,
    },
  });

  const onSubmit = (data: CapitalRecord) => {
    if (capitalRecord) {
      updateCapitalRecord(data);
    } else {
      addCapitalRecord(data);
    }
    resetCaitalInfo();
    reset({
      capitalCount: "",
      capitalDetails: "",
      capitalMainType: "",
      capitalType: "",
      notes: "",
    });
  };

  const {
    options: capitalTypeOptions,
    isLoading: isLoadingCapitalTypeOptions,
    isError: isErrorCapitalTypeOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "மூலதனவகை விளக்கம்",
      filterType: capitalDetails ? capitalDetails.toString() : undefined,
    },
  });

  const isFormFilled = hasFieldFilled(watch());

  return (
    <>
      <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 p-1 rounded-md`}>
        <Select
          register={register}
          name={`capitalMainType`}
          error={errors.capitalMainType}
          label="மூலதன வகை"
          options={capitalMainTypeOptions}
          loading={isLoadingCapitalMainTypeOptions}
          fetchError={isErrorCapitalMainTypeOptions}
          rules={{
            required: true,
          }}
        />
        <Select
          register={register}
          name={`capitalDetails`}
          error={errors.capitalDetails}
          label="மூலதன விவரம்"
          options={capitalDetailsOptions}
          loading={isLoadingCapitalDetailsOptions}
          fetchError={isErrorCapitalDetailsOptions}
          rules={{
            required: true,
          }}
        />
        {capitalMainType !== "சமூக மூலதனம்" &&
        capitalMainType !== "மனித மூலதனம்" ? (
          <Select
            register={register}
            name={`capitalType`}
            error={errors.capitalType}
            label="மூலதன வகை விளக்கம்"
            options={capitalTypeOptions}
            loading={isLoadingCapitalTypeOptions}
            fetchError={isErrorCapitalTypeOptions}
            rules={{
              required: true,
            }}
          />
        ) : null}
        <Input
          register={register}
          name={`capitalCount`}
          error={errors.capitalCount}
          placeholder="Type here"
          label="அளவு, எண்ணிக்கை, தொகை"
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
          {!capitalRecord ? "Add to list" : "Save"}
        </button>
      </div>
    </>
  );
};

export function Form3(props: Prop) {
  const methods = useForm<Form3Data>({
    defaultValues: props.form3Data
      ? props.form3Data
      : {
          capitalRecord: [
            {
              capitalCount: "",
              capitalDetails: "",
              capitalMainType: "",
              capitalType: "",
              notes: "",
            },
          ],
        },
    mode: "onChange",
    delayError: 500,
  });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isDirty, isValid },
    reset,
  } = methods;

  usePreventUnload(isDirty);

  const setForm3Data = useForm3Store((state) => state.setForm3Data);
  const resetCapitalRecord = useForm3Store((state) => state.resetCapitalInfo);
  React.useEffect(() => {
    resetCapitalRecord();
  }, [resetCapitalRecord]);

  const onSubmit = (data: Form3Data) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { capitalRecord, ...rest } = data;
    setForm3Data({
      ...rest,
    });
    props.onSuccess();
    reset();
  };

  const {
    options: educationQualificationsOptions,
    isLoading: isLoadingEducationQualificationsOptions,
    isError: isErrorEducationQualificationsOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "கல்வி",
    },
  });

  const {
    options: experienceOptions,
    isLoading: isLoadingExperienceOptions,
    isError: isErrorExperienceOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "அனுபவம்",
    },
  });

  useEffect(() => {
    if (
      !isLoadingEducationQualificationsOptions &&
      !isLoadingExperienceOptions
    ) {
      reset(props.form3Data);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoadingEducationQualificationsOptions, isLoadingExperienceOptions]);

  useEffect(() => {
    if (hasFieldFilled(watch())) {
      props.setHasFormFilled?.(
        hasObject(props.form3Data) ? !isDirty : hasFieldFilled(watch())
      );
    }
    return () => {
      props.setHasFormFilled?.(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.setHasFormFilled]);

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
          வியாபார திட்டத்தின் விவரம் (Details of the business plan)
        </h2>
        {/* General Information */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Input
            register={register}
            name="businessPlan.proposedProject"
            error={errors.businessPlan?.proposedProject}
            placeholder="Proposed Project"
            label="முன்மொழியும் திட்டம்"
            rules={{
              required: true,
            }}
          />
          <Input
            register={register}
            name="businessPlan.conductPerson"
            error={errors.businessPlan?.conductPerson}
            placeholder="The person conducting the project"
            label="திட்டத்தை நடத்தும் நபர்"
            rules={{
              required: true,
            }}
          />
        </div>
        <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
          திட்டம் சார்ந்த
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Input
            register={register}
            name="businessPlan.strengths"
            error={errors.businessPlan?.strengths}
            placeholder="Strengths"
            label="பலம்"
          />
          <Input
            register={register}
            name="businessPlan.weaknesses"
            error={errors.businessPlan?.weaknesses}
            placeholder="Weakness"
            label="பலவீனம்"
          />
          <Input
            register={register}
            name="businessPlan.expectedMonthlyIncome"
            error={errors.businessPlan?.expectedMonthlyIncome}
            placeholder="Expected Monthly Income"
            label="எதிர்பார்க்கப்படும் மாத வருமானம்"
            rules={{
              required: true,
              pattern: {
                value: /^[0-9]*$/,
                message: "Please enter numbers only",
              },
            }}
          />
        </div>
        {/* Other Information About Disabled Person */}
        <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
          இயலுமை/ இயலாமை
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Input
            register={register}
            name="otherInformation.movement"
            error={errors.otherInformation?.movement}
            placeholder="Movement (Indoors and Outdoors)"
            label="நகர்தல் (வீட்டினுள்ளும் வெளியேயும்)"
            rules={{
              required: true,
            }}
          />
          <Input
            register={register}
            name="otherInformation.selfCare"
            error={errors.otherInformation?.selfCare}
            placeholder="Self-care (self-care and activites of living, income generating activities)"
            label="தன்னிச்சை (சுயபராமரிப்பு மற்றும் அன்றாட செயற்பாடுகள், வருமான ஈட்டுநடவடிக்கை)"
            rules={{
              required: true,
            }}
          />
        </div>
        <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
          இயலுமை/ வருமானம் ஈட்டுநடவடிக்கை
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Select
            register={register}
            name="otherInformation.educationQualifications"
            error={errors.otherInformation?.educationQualifications}
            label="கல்வித்தரம்"
            rules={{
              required: true,
            }}
            options={educationQualificationsOptions}
            loading={isLoadingEducationQualificationsOptions}
            fetchError={isErrorEducationQualificationsOptions}
          />
          <Input
            register={register}
            name="otherInformation.technologySkills"
            error={errors.otherInformation?.technologySkills}
            placeholder="Technical Skills"
            label="தொழில்நுட்ப திறன்கள்"
          />
          <Input
            register={register}
            name="otherInformation.financialAccountingSkills"
            error={errors.otherInformation?.financialAccountingSkills}
            placeholder="Financial Accounting Skills"
            label="நிதிக்கையாள்கை திறன்கள்"
          />
          <Input
            register={register}
            name="otherInformation.marketingSkills"
            error={errors.otherInformation?.marketingSkills}
            placeholder="Marketing Skills"
            label="சந்தைப்படுத்தல் திறன்கள்"
          />
          <Select
            register={register}
            name="otherInformation.experience"
            error={errors.otherInformation?.experience}
            label="அனுபவம்"
            rules={{
              required: true,
            }}
            options={experienceOptions}
            loading={isLoadingExperienceOptions}
            fetchError={isErrorExperienceOptions}
          />
          <Textarea
            register={register}
            name="otherInformation.explainExperience"
            error={errors.otherInformation?.explainExperience}
            placeholder="Explain"
            label="விவரம்"
          />
        </div>
        <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
          ஆளுமை
        </h2>
        <div className="flex items-center justify-center space-x-1 sm:space-x-4 print:flex-col print:space-x-0 print:space-y-2">
          <div className="text-center sm:text-lg text-xs">ஊக்கம்</div>
          <div className="w-px h-8 bg-gray-400 print:w-full print:h-px"></div>
          <div className="text-center sm:text-lg text-xs">இயலாமை</div>
          <div className="w-px h-8 bg-gray-400 print:w-full print:h-px"></div>
          <div className="text-center sm:text-lg text-xs">நடத்தை</div>
          <div className="w-px h-8 bg-gray-400 print:w-full print:h-px"></div>
          <div className="text-center sm:text-lg text-xs">தன்னம்பிக்கை</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Textarea
            register={register}
            name="otherInformation.personality"
            error={errors.otherInformation?.personality}
            placeholder="Description"
            label="விவரம்"
          />
        </div>
        <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
          சொத்து
        </h2>

        <CapitalRecordForm />

        <CapitalTable />

        <div className="flex items-center justify-end">
          <button
            type="submit"
            disabled={!isValid}
            className="bg-primary text-white py-2 px-4 rounded-md disabled:bg-primary-light hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary-light"
          >
            Save Form and Next
          </button>
        </div>
      </form>
    </FormProvider>
  );
}
