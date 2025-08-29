import React, { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import CheckboxGroup from "../../../components/forms/CheckboxGroup";
import DatePicker from "../../../components/forms/DatePicker";
import Input from "../../../components/forms/Input";
import Radio from "../../../components/forms/Radio";
import Select from "../../../components/forms/Select";
import Textarea from "../../../components/forms/Textarea";
import { useDropdownOptions } from "../../../hooks/useDropdownOptions";
import { usePreventUnload } from "../../../hooks/usePreventUnload";
import { useForm2Store } from "../../../store/form2Store";
import { DisabilityInformation, Form2Data } from "../../../types";
import { formatDateInput, hasFieldFilled, hasObject } from "../../../utils";
import ProfilePicture from "../../../components/ProfilePicture";
import Alert from "../../../components/Alert";

interface Prop {
  form2Data?: Form2Data;
  isEdit?: boolean;
  onSuccess: () => void;
  setHasFormFilled?: React.Dispatch<React.SetStateAction<boolean>>;
}

const DisablityInfoTable = () => {
  const form2Data = useForm2Store((state) => state.form2Data);

  const selectDisablityInfo = useForm2Store(
    (state) => state.selectDisableInformation
  );
  const deleteDisablityInfo = useForm2Store(
    (state) => state.deleteDisableInformation
  );

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse border border-gray-200">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-primary px-4 py-2">#</th>
            <th className="border border-primary px-4 py-2">
              பாதிக்கப்பட்ட பாகம்
            </th>
            <th className="border border-primary px-4 py-2">இயலாமையின் வகை</th>
            <th className="border border-primary px-4 py-2">விவரிக்க</th>
            <th className="border border-primary px-4 py-2">
              இயலாமைக்கான காரணம்{" "}
            </th>
            <th className="border border-primary px-4 py-2">
              இயலாமை ஏற்பட்ட வருடம்
            </th>
            <th className="border border-primary px-4 py-2">நடவடிக்கை</th>
          </tr>
        </thead>
        <tbody>
          {form2Data?.disabledPerson.disabilityInformation &&
          form2Data?.disabledPerson.disabilityInformation?.length > 0 ? (
            form2Data?.disabledPerson.disabilityInformation.map(
              (member, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="border border-primary px-4 py-2 text-center">
                    {index + 1}
                  </td>
                  <td className="border border-primary px-4 py-2">
                    {member.vulnerablePart}
                  </td>
                  <td className="border border-primary px-4 py-2">
                    {member.disabilityType}
                  </td>
                  <td className="border border-primary px-4 py-2">
                    {member.explainTypeOfDisability ?? ""}
                  </td>
                  <td className="border border-primary px-4 py-2">
                    {member.reasonOfDisability}
                  </td>
                  <td className="border border-primary px-4 py-2">
                    {member.yearOfDisability
                      ? formatDateInput(member.yearOfDisability as string)
                      : ""}
                  </td>

                  <td className="border border-primary px-4 py-2 text-center">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        selectDisablityInfo(index);
                      }}
                      className="text-blue-600 hover:underline mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        deleteDisablityInfo(index);
                      }}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              )
            )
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

const DisabilityInformationForm: React.FC = () => {
  const disabilityInformation = useForm2Store(
    (state) => state.disabilityInformation
  );
  const {
    register,
    watch,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<DisabilityInformation>({
    values: disabilityInformation
      ? disabilityInformation
      : {
          disabilityType: "",
          reasonOfDisability: "",
          vulnerablePart: "",
          yearOfDisability: "",
          explainTypeOfDisability: "",
          toolsAreUsed: {
            notes: "",
            toolName: [],
          },
        },
  });

  usePreventUnload(isDirty);

  const vulnerablePart = watch(`vulnerablePart`);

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

  const addDisablityInfomation = useForm2Store(
    (state) => state.addDisabilityInformation
  );
  const resetDisabilityInformation = useForm2Store(
    (state) => state.resetDisableInformation
  );
  const updateDisablityInformation = useForm2Store(
    (state) => state.updateDisabilityInformation
  );
  const {
    options: disablityTypeOptions,
    isLoading: isLoadingDisablityTypeOptions,
    isError: isErrorDisablityTypeOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "இயலாமையின் வகை",
      filterType: vulnerablePart
        ? vulnerablePart === "வயிறு" ||
          vulnerablePart === "தலை" ||
          vulnerablePart === "நெஞ்சு" ||
          vulnerablePart === "முகம்/வாய்/மூக்கு"
          ? "ஏனைய பாகங்கள்"
          : vulnerablePart.toString()
        : undefined,
    },
  });

  const {
    options: disabilityReasonOptions,
    isLoading: isLoadingDisabilityReasonOptions,
    isError: isErrorDisabilityReasonOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "இயலாமைக்கான காரணம்",
    },
  });

  const {
    options: toolsNameOptions,
    isLoading: isLoadingToolsNameOptions,
    isError: isErrorToolsNameOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "பயன்படுத்தும் உபகரணங்கள்",
    },
  });

  const onSubmit = (data: DisabilityInformation) => {
    if (disabilityInformation) {
      updateDisablityInformation(data);
    } else {
      addDisablityInfomation(data);
    }
    resetDisabilityInformation();
    reset(
      {
        disabilityType: "",
        reasonOfDisability: "",
        vulnerablePart: "",
        yearOfDisability: "",
        explainTypeOfDisability: "",
        toolsAreUsed: {
          notes: "",
          toolName: [],
        },
      },
      { keepDefaultValues: false, keepValues: false }
    );
  };

  const isFormFilled = hasFieldFilled(watch());

  return (
    <>
      <div className={`flex flex-col sm:grid sm:grid-cols-2 gap-4`}>
        <Select
          register={register}
          name={`vulnerablePart`}
          error={errors.vulnerablePart}
          label="பாதிக்கப்பட்ட பாகம்"
          rules={{
            required: true,
          }}
          options={vulnerablePartOptions}
          loading={isLoadingVulnerablePartOptions}
          fetchError={isErrorVulnerablePartOptions}
        />
        <Select
          register={register}
          name={`disabilityType`}
          error={errors.disabilityType}
          label="இயலாமையின் வகை"
          rules={{
            required: true,
          }}
          options={disablityTypeOptions}
          loading={isLoadingDisablityTypeOptions}
          fetchError={isErrorDisablityTypeOptions}
        />
        <Textarea
          register={register}
          name={`explainTypeOfDisability`}
          error={errors?.explainTypeOfDisability}
          placeholder="Explain"
          label="விவரிக்க"
        />
        <Select
          register={register}
          name={`reasonOfDisability`}
          error={errors?.reasonOfDisability}
          label="இயலாமைக்கான காரணம்"
          rules={{
            required: true,
          }}
          options={disabilityReasonOptions}
          loading={isLoadingDisabilityReasonOptions}
          fetchError={isErrorDisabilityReasonOptions}
        />

        <DatePicker
          register={register}
          name={`yearOfDisability`}
          error={errors?.yearOfDisability}
          label="இயலாமை ஏற்பட்ட வருடம்"
          rules={{
            required: true,
          }}
        />
        <div />
        <CheckboxGroup
          register={register}
          name={`toolsAreUsed.toolName`}
          error={errors.toolsAreUsed?.toolName?.message}
          options={toolsNameOptions}
          loading={isLoadingToolsNameOptions}
          fetchError={isErrorToolsNameOptions}
          isRow={false}
          label="அவர்கள் தற்போது பயன்படுத்தும் உதவிக் கருவிகள்"
        />

        <Textarea
          register={register}
          name={`toolsAreUsed.notes`}
          error={errors?.toolsAreUsed?.notes}
          placeholder="Note"
          label="குறிப்பு"
        />
      </div>
      {isFormFilled ? (
        <Alert
          type="warning"
          message="Please click 'Add to list' or 'Save' button to store the data"
          className="mb-2"
        />
      ) : null}
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={handleSubmit(onSubmit)}
          className="bg-primary text-white py-2 px-4 rounded-md hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary-light"
        >
          {!disabilityInformation ? "Add to list" : "Save"}
        </button>
      </div>
    </>
  );
};

export function Form2(props: Prop) {
  const methods = useForm<Form2Data>({
    defaultValues: props.form2Data
      ? props.form2Data
      : {
          disabledPerson: {
            disabilityInformation: [
              {
                vulnerablePart: "",
                disabilityType: "",
                explainTypeOfDisability: "",
                reasonOfDisability: "",
                yearOfDisability: new Date().getFullYear().toString(),
              },
            ],
          },
        },
    mode: "onChange",
    delayError: 500,
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    control,
    watch,
    formState: { errors, isDirty, isValid },
  } = methods;

  usePreventUnload(isDirty);

  const setForm2Data = useForm2Store((state) => state.setForm2Data);
  const onSubmit = (data: Form2Data) => {
    console.log({
      ...data,
      disabledPerson: {
        ...data.disabledPerson,
        disabilityInformation: undefined,
      },
    });
    setForm2Data({
      ...data,
      disabledPerson: {
        ...data.disabledPerson,
        disabilityInformation: undefined,
      },
    });
    if (props.isEdit) {
      props.onSuccess();
    }
    reset();
  };

  const {
    options: civilStatusOptions,
    isLoading: isLoadingCivilStatusOptions,
    isError: isErrorCivilStatusOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "குடியியல் நிலை",
    },
  });

  useEffect(() => {
    if (!isLoadingCivilStatusOptions) {
      reset(props.form2Data);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoadingCivilStatusOptions]);

  const handleProfileImageChange = (base64Image: string) => {
    setValue("disabledPerson.profileImage", base64Image);
  };

  useEffect(() => {
    if (hasFieldFilled(watch())) {
      props.setHasFormFilled?.(
        hasObject(props.form2Data) ? !isDirty : hasFieldFilled(watch())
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
          இயலாமைக்கு உட்பட்ட நபரின் விவரம் (Description of disabled person)
        </h2>
        {/* General Information */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-sm font-medium text-primary">
              இயலாமைக்கு உட்பட்ட நபரின் படம்
            </label>
            <ProfilePicture
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-expect-error
              control={control}
              name="disabledPerson.profileImage"
              defaultValue={getValues("disabledPerson.profileImage")}
              onImageChange={handleProfileImageChange}
            />
          </div>
          <Input
            register={register}
            name="disabledPerson.firstName"
            error={errors.disabledPerson?.firstName}
            placeholder="First Name"
            label="முதல் பெயர்"
            rules={{
              required: true,
            }}
          />
          <Input
            register={register}
            name="disabledPerson.lastName"
            error={errors.disabledPerson?.lastName}
            placeholder="Last Name"
            label="பெயர்"
            rules={{
              required: true,
            }}
          />
          <Radio
            label="பாலினம்"
            register={register}
            name="disabledPerson.gender"
            error={errors.disabledPerson?.gender}
            rules={{
              required: true,
            }}
            options={[
              {
                label: "ஆண் (Male)",
                value: "ஆண்",
              },
              {
                label: "பெண் (Female)",
                value: "பெண்",
              },
              {
                label: "மூன்றாம் பாலினம் (Other)",
                value: "மூன்றாம் பாலினம்",
              },
            ]}
          />
          <DatePicker
            label="பிறந்த தேதி"
            name="disabledPerson.dob"
            error={errors.disabledPerson?.dob}
            register={register}
            rules={{
              required: true,
            }}
          />
          <Input
            register={register}
            name="disabledPerson.nicNumber"
            error={errors.disabledPerson?.nicNumber}
            placeholder="NIC Number"
            label="தேசிய அடையாள அட்டை எண்"
            rules={{
              pattern: {
                value: /^(\d{9}[VX]|^\d{12})$/,
                message: "Invalid NIC number format",
              },
            }}
          />
          <Select
            register={register}
            name="disabledPerson.civilStatus"
            error={errors.disabledPerson?.civilStatus}
            label="திருமண நிலை"
            rules={{
              required: true,
            }}
            options={civilStatusOptions}
            loading={isLoadingCivilStatusOptions}
            fetchError={isErrorCivilStatusOptions}
          />

          <Input
            register={register}
            name="disabledPerson.phoneNumber"
            type="number"
            error={errors.disabledPerson?.phoneNumber}
            placeholder="Phone Number"
            label="தொலைபேசி எண்"
            rules={{
              required: true,
              pattern: {
                value: /^0\d{9}$/,
                message: "Invalid phone number format",
              },
            }}
          />
        </div>

        {/* Disability Information */}
        <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
          இயலாமையின் விவரம்
        </h2>
        <div className="space-y-4">
          <DisabilityInformationForm />
          <DisablityInfoTable />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            register={register}
            name="otherInformations.earningBeforeDisability"
            error={errors.otherInformations?.earningBeforeDisability}
            placeholder="Income generation before disability occurs"
            label="இயலாமை ஏற்பட முன்னர் வருமான ஈட்டு நடவடிக்கை"
            rules={{
              required: true,
            }}
          />
          <Input
            register={register}
            name="otherInformations.earningCurrently"
            error={errors.otherInformations?.earningCurrently}
            placeholder="Currently engaged in income generation"
            label="தற்போது ஈடுபட்டுள்ள வருமானம் ஈட்டும் முறை"
            rules={{
              required: true,
            }}
          />
          <Input
            register={register}
            name="otherInformations.futurePlan"
            error={errors.otherInformations?.futurePlan}
            placeholder="Future Plan"
            label="எதிர்கால திட்டம்"
            rules={{
              required: true,
            }}
          />
        </div>
        <div className="flex items-center gap-2 justify-end">
          <button
            type="submit"
            disabled={!isValid}
            className="bg-primary text-white py-2 px-4 rounded-md disabled:bg-primary-light hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary-light"
          >
           {props.isEdit ? "Save Form and Next" :  "Save Form"}
          </button>
        </div>
      </form>
    </FormProvider>
  );
}
