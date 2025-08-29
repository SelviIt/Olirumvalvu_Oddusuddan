/* eslint-disable @typescript-eslint/ban-ts-comment */
import React, { useEffect } from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import Input from "../../../components/forms/Input";
import Select from "../../../components/forms/Select";
import { PlusIcon } from "../../../components/icons";
import { useDropdownOptions } from "../../../hooks/useDropdownOptions";
import { usePreventUnload } from "../../../hooks/usePreventUnload";
import { FinancialRecord, Form4Data, Form4DataExtended } from "../../../types";
import { useForm4Store } from "../../../store/form4Store";
import { hasFieldFilled, hasObject } from "../../../utils";

interface Prop {
  onSuccess: () => void;
  form4Data?: Form4Data;
  setHasFormFilled?: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Form4: React.FC<Prop> = (props: Prop) => {
  const {
    options: expenseOptions,
    isLoading: isLoadingExpenseOptions,
    isError: isErrorExpenseOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "செலவு வகை",
    },
  });

  const {
    options: incomeOptions,
    isLoading: isLoadingIncomeOptions,
    isError: isErrorIncomeOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "வருமானம்",
    },
  });

  const composedIncomeRecord = props.form4Data?.financialRecord.filter(
    (item) => item.incomeExpence === "Income"
  );
  const composedExpenseRecord = props.form4Data?.financialRecord.filter(
    (item) => item.incomeExpence === "Expense"
  );

  const methods = useForm<Form4DataExtended>({
    // @ts-expect-error
    defaultValues: props.form4Data
      ? {
          ...props.form4Data,
          incomeRecord: composedIncomeRecord,
          expenseRecord: composedExpenseRecord,
        }
      : {
          incomeRecord: [
            {
              incomeExpence: "Income",
              inExDescription: "",
              amount: "",
              monthOfYear: "",
              who: "",
            },
          ],
          expenseRecord: [
            {
              incomeExpence: "Expense",
              inExDescription: "",
              amount: "",
            },
          ],
          assessedNeed: {},
        },
    mode: "onChange",
    delayError: 500,
  });

  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty, isValid },
  } = methods;

  const {
    fields: expenseFields,
    append: appendExpense,
    remove: removeExpense,
  } = useFieldArray({
    control,
    name: "expenseRecord",
  });
  const {
    fields: incomeFields,
    append: appendIncome,
    remove: removeIncome,
  } = useFieldArray({
    control,
    name: "incomeRecord",
  });

  usePreventUnload(isDirty);

  const setForm4Data = useForm4Store((state) => state.setForm4Data);

  const onSubmit = (data: Form4DataExtended) => {
    const financialRecord: FinancialRecord[] = data.expenseRecord.concat(
      data.incomeRecord
    );
    setForm4Data({
      ...data,
      financialRecord,
    });
    reset();
    props.onSuccess();
  };

  const {
    options: ownershipOfLandOptions,
    isLoading: isLoadingOwnershipOfLandOptions,
    isError: isErrorOwnershipOfLandOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "காணியின் உரிமை",
    },
  });

  const {
    options: typeOfHouseOptions,
    isLoading: isLoadingTypeOfHouseOptions,
    isError: isErrorTypeOfHouseOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "வீட்டின் வகை",
    },
  });

  const {
    options: characterOfStoolsOptions,
    isLoading: isLoadingCharacterOfStoolsOptions,
    isError: isErrorCharacterOfStoolsOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "மலசலகூடத்தின் தன்மை",
    },
  });

  const {
    options: drinkingWaterOptions,
    isLoading: isLoadingDrinkingWaterOptions,
    isError: isErrorDrinkingWaterOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "குடிநீர் பெறும் வழி",
    },
  });

  const {
    options: electricityFacilityOptions,
    isLoading: isLoadingElectricityFacilityOptions,
    isError: isErrorElectricityFacilityOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "மின்சார வசதி",
    },
  });

  useEffect(() => {
    if (
      !isLoadingCharacterOfStoolsOptions &&
      !isLoadingDrinkingWaterOptions &&
      !isLoadingElectricityFacilityOptions &&
      !isLoadingExpenseOptions &&
      !isLoadingIncomeOptions &&
      !isLoadingOwnershipOfLandOptions &&
      !isLoadingTypeOfHouseOptions
    ) {
      reset({
        otherInformation: props.form4Data?.otherInformation,
        assessedNeed: props.form4Data?.assessedNeed,
        //@ts-expect-error
        incomeRecord: composedIncomeRecord ?? [],
        //@ts-expect-error
        expenseRecord: composedExpenseRecord ?? [],
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isLoadingCharacterOfStoolsOptions,
    isLoadingDrinkingWaterOptions,
    isLoadingElectricityFacilityOptions,
    isLoadingExpenseOptions,
    isLoadingIncomeOptions,
    isLoadingOwnershipOfLandOptions,
    isLoadingTypeOfHouseOptions,
  ]);

 
   useEffect(() => {
     if (hasFieldFilled(watch())) {
       props.setHasFormFilled?.(
         hasObject(props.form4Data) ? !isDirty : hasFieldFilled(watch())
       );
     }
     return () => {
       props.setHasFormFilled?.(false);
     };
     // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [props.setHasFormFilled]);

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
          சூழலியற் காரணிகள் (Environmental Factors)
        </h2>
        <h2 className="text-base font-bold text-center bg-primary-light p-4 rounded-lg text-white">
          வாழ்வாதாரத்தை மேம்படுத்த அடையாளங் காணப்பட்ட பிரதான தடைகள்
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            register={register}
            name="otherInformation.mindObstacle"
            error={errors.otherInformation?.mindObstacle}
            placeholder="Mind Obstacles"
            label="சூழலியல் தடைகள்"
          />
          <Input
            register={register}
            name="otherInformation.environment"
            error={errors.otherInformation?.environment}
            placeholder="Major constraints identified to improve livelihoodsare"
            label="மனநிலை தொடர்பான தடைகள்"
          />
          <Input
            register={register}
            name="otherInformation.identifiedFacilitiesImprove"
            error={errors.otherInformation?.identifiedFacilitiesImprove}
            placeholder="Major facilities identified to improve livelihoods"
            label="வாழ்வாதாரத்தை மேம்படுத்த அடையாளங் காணப்பட்ட பிரதான வசதிப்படுத்தல்கள்"
          />
          <Input
            register={register}
            name="otherInformation.planForImprovement"
            error={errors.otherInformation?.planForImprovement}
            placeholder="Plan that will enrich the family's economy"
            label="குடும்பத்தின் பொருளாதாரத்தை வளப்படுத்த கொண்டிருக்கும் திட்ட வரைபு"
          />
        </div>

        <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
          குடும்ப பொருளாதார நிலை
        </h2>
        <h2 className="text-lg font-bold text-center p-2 rounded-lg text-primary">
          செலவுஅடிப்படை மதிப்பீடு, மாதாந்தம்
        </h2>
        <div>
          <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
            செலவு
          </h2>
        </div>
        {expenseFields.map((item, index) => (
          <div
            key={item.id}
            className={`grid grid-cols-1 sm:grid-cols-3 gap-4 items-center ${
              index % 2 === 0 ? "bg-white" : "bg-gray-100"
            } p-1 rounded-md`}
          >
            <Select
              register={register}
              name={`expenseRecord.${index}.inExDescription`}
              error={errors.expenseRecord?.[index]?.inExDescription}
              label="பொருள்"
              rules={{
                required: true,
              }}
              options={expenseOptions}
              loading={isLoadingExpenseOptions}
              fetchError={isErrorExpenseOptions}
            />
            <Input
              register={register}
              name={`expenseRecord.${index}.amount`}
              error={errors.expenseRecord?.[index]?.amount}
              placeholder="Amount"
              label="தொகை"
              rules={{
                required: true,
              }}
            />
            <button
              type="button"
              disabled={expenseFields.length === 1}
              onClick={() => removeExpense(index)}
              className="px-4 py-2 bg-red-500 disabled:bg-red-300 text-white rounded hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() =>
            appendExpense({
              incomeExpence: "Expense",
              inExDescription: "",
              amount: "",
            })
          }
          className="flex items-center text-blue-600 hover:text-blue-700"
        >
          <PlusIcon className="w-4 h-4 mr-2" /> Add Expense
        </button>
        <div>
          <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
            வருமானம்
          </h2>
        </div>
        {incomeFields.map((item, index) => (
          <div
            key={item.id}
            className={`grid grid-cols-1 sm:grid-cols-3 gap-4 items-center ${
              index % 2 === 0 ? "bg-white" : "bg-gray-100"
            } p-4 rounded-md`}
          >
            <Select
              register={register}
              name={`incomeRecord.${index}.inExDescription`}
              error={errors.incomeRecord?.[index]?.inExDescription}
              label="மூலம்"
              rules={{
                required: true,
              }}
              options={incomeOptions}
              loading={isLoadingIncomeOptions}
              fetchError={isErrorIncomeOptions}
            />
            <Input
              register={register}
              name={`incomeRecord.${index}.amount`}
              error={errors.incomeRecord?.[index]?.amount}
              placeholder="Amount"
              label="தொகை"
              rules={{
                required: true,
              }}
            />
            <Input
              register={register}
              name={`incomeRecord.${index}.monthOfYear`}
              error={errors.incomeRecord?.[index]?.monthOfYear}
              placeholder="Month of year"
              label="வ. வ. பெ. மா. எ"
              rules={{
                required: true,
              }}
            />
            <Input
              register={register}
              name={`incomeRecord.${index}.who`}
              error={errors.incomeRecord?.[index]?.who}
              placeholder="Responsible Person"
              label="யார்?"
              rules={{
                required: true,
              }}
            />
            <button
              type="button"
              disabled={incomeFields.length === 1}
              onClick={() => removeIncome(index)}
              className="px-4 py-2 bg-red-500 disabled:bg-red-300 text-white rounded hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() =>
            appendIncome({
              incomeExpence: "Income",
              inExDescription: "",
              amount: "",
              monthOfYear: "",
              who: "",
            })
          }
          className="flex items-center text-blue-600 hover:text-blue-700"
        >
          <PlusIcon className="w-4 h-4 mr-2" /> Add Income
        </button>
        <div className="text-primary text-xs sm:text-base">
          <p>
            <strong>வ.வ.பெ.மா.எ</strong> - வருடத்தில் வருமானம் பெறும் மாதங்களின்
            எண்ணிக்கை
          </p>
          <p>
            <strong> யார்</strong> - குடும்பத்தில் சம்பாதிப்பவர் யார்
          </p>
        </div>
        {/* Assessed Needs */}
        <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
          அடையாளம் காணப்பட்ட தேவைகள்
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            register={register}
            name="assessedNeed.movingEquipment"
            error={errors.assessedNeed?.movingEquipment}
            placeholder="Moving Equipment"
            label="நகரும் உபகரணங்கள் (ஆதார உபகரணங்கள் )"
          />
          <Input
            register={register}
            name="assessedNeed.alternativeToDailyActivities"
            error={errors.assessedNeed?.alternativeToDailyActivities}
            placeholder="Alternative to Daily Activities"
            label="நாளாந்த செயற்பாடுகளுக்கான மாற்றொழுங்குகள்"
          />
          <Input
            register={register}
            name="assessedNeed.homeModifications"
            error={errors.assessedNeed?.homeModifications}
            placeholder="Home Modifications"
            label="வீட்டில் மாற்றமைப்புகள்"
          />
          <Select
            register={register}
            name="assessedNeed.ownershipOfLand"
            error={errors.assessedNeed?.ownershipOfLand}
            label="காணியின் உரிமை"
            rules={{
              required: true,
            }}
            options={ownershipOfLandOptions}
            loading={isLoadingOwnershipOfLandOptions}
            fetchError={isErrorOwnershipOfLandOptions}
          />
          <Select
            register={register}
            name="assessedNeed.typeOfHouse"
            error={errors.assessedNeed?.typeOfHouse}
            label="வீட்டின் வகை"
            rules={{
              required: true,
            }}
            options={typeOfHouseOptions}
            loading={isLoadingTypeOfHouseOptions}
            fetchError={isErrorTypeOfHouseOptions}
          />
          <Select
            register={register}
            name="assessedNeed.charactorOfStools"
            error={errors.assessedNeed?.charactorOfStools}
            label="மலசலகூடத்தின் தன்மை"
            rules={{
              required: true,
            }}
            options={characterOfStoolsOptions}
            loading={isLoadingCharacterOfStoolsOptions}
            fetchError={isErrorCharacterOfStoolsOptions}
          />
          <Select
            register={register}
            name="assessedNeed.drinkingWater"
            error={errors.assessedNeed?.drinkingWater}
            label="குடிநீர் பெறும் வழி"
            rules={{
              required: true,
            }}
            options={drinkingWaterOptions}
            loading={isLoadingDrinkingWaterOptions}
            fetchError={isErrorDrinkingWaterOptions}
          />
          <Input
            register={register}
            name="assessedNeed.durationForDrinkingWater"
            error={errors.assessedNeed?.durationForDrinkingWater}
            placeholder="Duration for Drinking Water"
            label="குடிநீர் எடுப்பதற்கான தூரம்"
          />
          <Select
            register={register}
            name="assessedNeed.electricityFacility"
            error={errors.assessedNeed?.electricityFacility}
            label="மின்சாரம் வசதி"
            rules={{
              required: true,
            }}
            options={electricityFacilityOptions}
            loading={isLoadingElectricityFacilityOptions}
            fetchError={isErrorElectricityFacilityOptions}
          />
          <Input
            register={register}
            name="assessedNeed.modificationInInstruments"
            error={errors.assessedNeed?.modificationInInstruments}
            placeholder="Modification in Instruments"
            label="கருவிகளில் மாற்றமைப்புகள்"
          />
          <Input
            register={register}
            name="assessedNeed.trainingsSoftTechnicalSkills"
            error={errors.assessedNeed?.trainingsSoftTechnicalSkills}
            placeholder="Trainings on Soft/Technical Skills"
            label="பயிற்சிகள் (மென்திறன் /தொழில்நுட்ப திறன்கள்)"
          />
          <Input
            register={register}
            name="assessedNeed.helpNeededToBoostSelfConfidence"
            error={errors.assessedNeed?.helpNeededToBoostSelfConfidence}
            placeholder="Help Needed to Boost Self Confidence"
            label="தன்னம்பிக்கையை உயர்த்தத் தேவையான உதவி (உளஆற்றுப்படுத்துகை, தலைமைத்துவம்)"
          />
        </div>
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
};
