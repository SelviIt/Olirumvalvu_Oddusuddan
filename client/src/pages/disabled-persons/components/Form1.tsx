import React, { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Alert from "../../../components/Alert";
import DatePicker from "../../../components/forms/DatePicker";
import Input from "../../../components/forms/Input";
import Radio from "../../../components/forms/Radio";
import Select from "../../../components/forms/Select";
import Textarea from "../../../components/forms/Textarea";
import { useDropdownOptions } from "../../../hooks/useDropdownOptions";
import { usePreventUnload } from "../../../hooks/usePreventUnload";
import { useForm1Store } from "../../../store/form1Store";
import {
  FamilyMember,
  Form1Data,
  Form1DataExtended,
  InformationProvider,
} from "../../../types";
import { formatDateInput, hasFieldFilled, hasObject } from "../../../utils";
import toast from "react-hot-toast";

interface Prop {
  onSuccess: () => void;
  form1Data?: Form1Data;
  setHasFormFilled?: React.Dispatch<React.SetStateAction<boolean>>;
}

const FamilyMembersTable = () => {
  const form1Data = useForm1Store((state) => state.form1Data);
  const deleteFamilyMember = useForm1Store((state) => state.deleteFamilyMember);
  const selectFamilyMember = useForm1Store((state) => state.selectFamilyMember);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse border border-gray-200">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-primary px-4 py-2">#</th>
            <th className="border border-primary px-4 py-2">முதல் பெயர்</th>
            <th className="border border-primary px-4 py-2">பெயர்</th>
            <th className="border border-primary px-4 py-2">உறவுமுறை</th>
            <th className="border border-primary px-4 py-2">பால்</th>
            <th className="border border-primary px-4 py-2">பிறந்த திகதி</th>
            <th className="border border-primary px-4 py-2">தொழில்</th>
            <th className="border border-primary px-4 py-2">திருமண நிலை</th>
            <th className="border border-primary px-4 py-2">நடவடிக்கை</th>
          </tr>
        </thead>
        <tbody>
          {form1Data?.familyMembers && form1Data?.familyMembers?.length > 0 ? (
            form1Data?.familyMembers?.map((member, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="border border-primary px-4 py-2 text-center">
                  {index + 1}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.firstName ?? "--"}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.lastName}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.relationship}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.gender}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.dob ? formatDateInput(member.dob as string) : ""}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.profession}
                </td>
                <td className="border border-primary px-4 py-2">
                  {member.civilStatus}
                </td>
                <td className="border border-primary px-4 py-2 text-center">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      selectFamilyMember(index);
                    }}
                    className="text-blue-600 hover:underline mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      deleteFamilyMember(index);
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
                No family members added yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

const FamilyMembersForm = () => {
  const familyMember = useForm1Store((state) => state.familyMember);
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
    watch,
  } = useForm<FamilyMember>({
    values: hasObject(familyMember)
      ? familyMember
      : {
          gender: "",
          lastName: "",
          relationship: "",
          civilStatus: "",
          dob: "",
          firstName: "",
          profession: "",
        },
    mode: "onChange",
    delayError: 500,
  });

  usePreventUnload(isDirty);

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
    options: professionOptions,
    isLoading: isLoadingProfessionOptions,
    isError: isErrorProfessionOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "தொழில்",
    },
  });

  const addFamilyMember = useForm1Store((state) => state.addFamilyMember);
  const updateFamilyMember = useForm1Store((state) => state.updateFamilyMember);
  const resetFamilyMember = useForm1Store((state) => state.resetFamilyMember);

  const onSubmit = (data: FamilyMember) => {
    if (hasObject(familyMember)) {
      updateFamilyMember(data);
    } else {
      addFamilyMember(data);
    }

    resetFamilyMember();
    reset(
      {
        gender: "",
        lastName: "",
        relationship: "",
        civilStatus: "",
        dob: "",
        firstName: "",
        profession: "",
      },
      { keepValues: false, keepDefaultValues: false }
    );
  };

  const isFormFilled = hasFieldFilled(watch());

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Input
          register={register}
          name={`firstName`}
          error={errors.firstName}
          placeholder="First Name"
          label="முதல் பெயர்"
        />
        <Input
          register={register}
          name={`lastName`}
          error={errors.lastName}
          placeholder="Last Name"
          label="பெயர்"
          rules={{
            required: "This field is required",
          }}
        />
        <Select
          register={register}
          name={`relationship`}
          error={errors.relationship}
          label="உறவுமுறை (மாற்றுத்திறனாளியுடன்)"
          rules={{
            required: "This field is required",
          }}
          options={relationshipOptions}
          loading={isLoadingRelationshipOptions}
          fetchError={isErrorRelationshipOptions}
        />
        <Radio
          register={register}
          name={`gender`}
          error={errors.gender}
          label="பால்"
          rules={{
            required: "This field is required",
          }}
          options={[
            { value: "ஆண்", label: "ஆண் (Male)" },
            { value: "பெண்", label: "பெண் (Female)" },
            {
              value: "மூன்றாம் பாலினம்",
              label: "மூன்றாம் பாலினம் (Other)",
            },
          ]}
        />
        <DatePicker
          register={register}
          name={`dob`}
          error={errors.dob}
          label="பிறந்த திகதி"
          placeholder="Date of Birth"
        />
        <Select
          register={register}
          name={`profession`}
          error={errors.profession}
          label="தொழில்"
          options={professionOptions}
          loading={isLoadingProfessionOptions}
          fetchError={isErrorProfessionOptions}
        />
        <Select
          register={register}
          name={`civilStatus`}
          error={errors.civilStatus}
          label="திருமண நிலை"
          options={civilStatusOptions}
          loading={isLoadingCivilStatusOptions}
          fetchError={isErrorCivilStatusOptions}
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
          {!familyMember ? "Add to list" : "Save"}
        </button>
      </div>
    </div>
  );
};

export const Form1: React.FC<Prop> = (props: Prop) => {
  const {
    register,
    handleSubmit,
    watch,
    setError,
    getValues,
    clearErrors,
    getFieldState,
    formState: { errors, isDirty, isValid },
    reset,
  } = useForm<Form1DataExtended>({
    defaultValues: props.form1Data
      ? props.form1Data
      : {
          evaluationDate: formatDateInput(new Date().toString()),
          address: {
            district: "முல்லைத்தீவு",
            dsDivision: "ஒட்டுசுட்டான்",
          },
        },
    mode: "all",
    delayError: 500,
  });

  usePreventUnload(isDirty);

  const setForm1Data = useForm1Store((state) => state.setForm1Data);

  const form1Data = useForm1Store((state) => state.form1Data);

  const onSubmit = (data: Form1DataExtended) => {
    setForm1Data({
      ...data,
      familyMembers: form1Data?.familyMembers ?? [],
    });
    props.onSuccess();
    reset();
  };

  const watchInformationProvider = watch("informationProvider");
  const informationProviderState = getFieldState("informationProvider");
  const informationProviderFilled = hasFieldFilled(
    watchInformationProvider as InformationProvider
  );

  const validateFields = useCallback(() => {
    const informationProvider = getValues("informationProvider");
    if (informationProviderFilled) {
      if (!informationProvider?.providerName?.trim()) {
        setError("informationProvider.providerName", {
          type: "required",
          message: "This field is required",
        });
      } else {
        clearErrors("informationProvider.providerName");
      }
      if (!informationProvider?.relationship?.trim()) {
        setError("informationProvider.relationship", {
          type: "required",
          message: "This field is required",
        });
      } else {
        clearErrors("informationProvider.relationship");
      }
    } else {
      clearErrors("informationProvider");
    }
  }, [clearErrors, getValues, informationProviderFilled, setError]);

  useEffect(() => {
    validateFields();
  }, [
    watchInformationProvider,
    validateFields,
    informationProviderFilled,
    isValid,
  ]);

  const district = watch("address.district");
  const dsDivision = watch("address.dsDivision");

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
    options: districtOptions,
    isLoading: isLoadingDistrictOptions,
    isError: isErrorDistrictOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "மாவட்டம்",
    },
  });

  const {
    options: dsDivisionOptions,
    isLoading: isLoadingDSDivisionOptions,
    isError: isErrorDSDivisionOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "பிரதேச செயலக பிரிவு",
      filterType: district ? district.toString() : undefined,
    },
  });

  const {
    options: gsDivisionOptions,
    isLoading: isLoadingGSDivisionOptions,
    isError: isErrorGSDivisionOptions,
  } = useDropdownOptions({
    endpoint: "/dropdowns",
    params: {
      itemType: "கிராம சேவகர் பிரிவு",
      filterType: dsDivision ? dsDivision.toString() : undefined,
    },
  });

  useEffect(() => {
    if (
      !isLoadingDistrictOptions &&
      !isLoadingDSDivisionOptions &&
      !isLoadingCivilStatusOptions &&
      !isLoadingDistrictOptions &&
      !isLoadingRelationshipOptions
    ) {
      reset(props.form1Data);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isLoadingDistrictOptions,
    isLoadingDSDivisionOptions,
    isLoadingCivilStatusOptions,
    isLoadingRelationshipOptions,
  ]);
  const [isProviderSaved, setIsProviderSaved] = useState<boolean>(false);
  const addFamilyMember = useForm1Store((state) => state.addFamilyMember);

  const sumbitInformationProvider = () => {
    const informationProvider = getValues("informationProvider");
    if (hasObject(informationProvider)) {
      addFamilyMember({
        ...informationProvider,
        gender: informationProvider?.gender ?? "",
        lastName: informationProvider?.providerName ?? "",
        dob: informationProvider?.dob
          ? formatDateInput(informationProvider?.dob as string)
          : "",
      });
      setIsProviderSaved(true);
      toast.success("Provider details saved in family member");
    }
  };

  useEffect(() => {
    if (hasFieldFilled(watch())) {
      props.setHasFormFilled?.(
        hasObject(props.form1Data) ? !isDirty : hasFieldFilled(watch())
      );
    }
    return () => {
      props.setHasFormFilled?.(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.setHasFormFilled]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Input
          register={register}
          name="codeNo"
          error={errors.codeNo}
          placeholder="Code"
          label="குறியீடு"
          rules={{
            required: true,
          }}
        />
        <Input
          register={register}
          name="groupName"
          error={errors.groupName}
          placeholder="Self-Help Group"
          label="சுயஉதவி குழு"
          rules={{
            required: true,
          }}
        />
      </div>
      <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
        பொதுவான தகவல்கள் (General Information)
      </h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <DatePicker
          label="மதிப்பீட்டு திகதி"
          name="evaluationDate"
          error={errors.evaluationDate}
          register={register}
          rules={{
            required: true,
          }}
        />
        <Input
          register={register}
          name="evaluatorName"
          error={errors.evaluatorName}
          placeholder="Assessor's Name"
          label="மதிப்பீடு செய்பவரின் பெயர்"
          rules={{
            required: true,
          }}
        />
        <Input
          register={register}
          name="headOfHousehold"
          error={errors.headOfHousehold}
          placeholder="Head of Household Name"
          label="குடும்பத் தலைவரின் முழுப் பெயர்"
          rules={{
            required: true,
          }}
        />
      </div>

      {/* Information Provider */}
      <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
        தகவல் வழங்குநர்
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Input
          register={register}
          name="informationProvider.providerName"
          error={errors.informationProvider?.providerName}
          placeholder="Information Provider Name"
          label="தகவல் வழங்குநர் பெயர்"
        />
        <Select
          label="உறவுமுறை (மாற்றுத்திறனாளியுடன்)"
          name="informationProvider.relationship"
          error={errors.informationProvider?.relationship}
          register={register}
          options={relationshipOptions}
          loading={isLoadingRelationshipOptions}
          fetchError={isErrorRelationshipOptions}
        />
        <Radio
          label="பால்"
          register={register}
          name="informationProvider.gender"
          error={errors.informationProvider?.gender}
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
          label="பிறந்த திகதி"
          name="informationProvider.dob"
          error={errors.informationProvider?.dob}
          register={register}
        />
        <Input
          register={register}
          name="informationProvider.nicNumber"
          error={errors.informationProvider?.nicNumber}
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
          name="informationProvider.civilStatus"
          error={errors.informationProvider?.civilStatus}
          label="திருமண நிலை"
          options={civilStatusOptions}
          loading={isLoadingCivilStatusOptions}
          fetchError={isErrorCivilStatusOptions}
        />
      </div>
    {props.form1Data ? null :  <>
        {informationProviderFilled ? (
          <Alert
            type="info"
            message="Do you want to add infomation provider details into family members?"
            action={
              <button
                disabled={informationProviderState.invalid || isProviderSaved}
                onClick={(e) => {
                  e.preventDefault();
                  sumbitInformationProvider();
                }}
                className="bg-primary text-white py-2 px-4 rounded-md disabled:bg-primary-light hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary-light"
              >
                Add Familymember
              </button>
            }
          />
        ) : null}
      </>
}
      {/* Address */}
      <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
        முகவரி
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Select
          label="மாவட்டம்"
          name="address.district"
          error={errors.address?.district}
          register={register}
          rules={{
            required: true,
          }}
          options={districtOptions}
          loading={isLoadingDistrictOptions}
          fetchError={isErrorDistrictOptions}
        />
        <Select
          label="பி.செ..பிரிவு"
          name="address.dsDivision"
          rules={{
            required: true,
          }}
          error={errors.address?.dsDivision}
          register={register}
          options={dsDivisionOptions}
          loading={isLoadingDSDivisionOptions}
          fetchError={isErrorDSDivisionOptions}
        />
        <Select
          label="கி.சே. பிரிவு"
          name="address.gsDivision"
          rules={{
            required: true,
          }}
          error={errors.address?.gsDivision}
          register={register}
          options={gsDivisionOptions}
          loading={isLoadingGSDivisionOptions}
          fetchError={isErrorGSDivisionOptions}
        />
        <Textarea
          label="முகவரி"
          name="address.addressDescription"
          error={errors.address?.addressDescription}
          register={register}
          placeholder="Address"
        />
        <Input
          label="தொலைபேசி எண்"
          name="address.phoneNumber"
          type="number"
          error={errors.address?.phoneNumber}
          register={register}
          placeholder="Phone Number"
          rules={{
            pattern: {
              value: /^0\d{9}$/,
              message: "Invalid phone number format",
            },
          }}
        />
      </div>

      {/* Family Members */}
      <h2 className="text-base sm:text-lg font-bold text-center bg-primary p-4 rounded-lg text-white">
        குடும்பத்தில் உள்ளோர் விபரம்
      </h2>
      <div className="space-y-4">
        <FamilyMembersForm />
        <FamilyMembersTable />
      </div>
      {informationProviderState.invalid ? (
        <Alert
          type="warning"
          message="information provider required fields missing"
        />
      ) : null}
      <div className="flex items-center justify-end">
        <button
          disabled={!isValid}
          type="submit"
          className="bg-primary text-white py-2 px-4 rounded-md disabled:bg-primary-light hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary-light"
        >
          Save Form and Next
        </button>
      </div>
    </form>
  );
};
