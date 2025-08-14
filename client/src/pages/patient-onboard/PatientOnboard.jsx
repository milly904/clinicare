import useMetaArgs from "@/hooks/useMeta";
import { bloodGroup, formatDate } from "@/utils/constant";
import { validatePatientSchema } from "@/utils/dataSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useAuth } from "@/contextStore";
import { useEffect, useMemo, useState } from "react";

export default function PatientOnboard() {
  useMetaArgs({
    title: "Patient Onboard - Clinicare",
    description: "Complete your patient profile",
    keywords: "Health, Register, Clinic, Hospital",
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [field, setField] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(validatePatientSchema),
  });
  const { user } = useAuth();
  const gender = ["male", "female", "other"];
  const bloodGroupOptions = Object.entries(bloodGroup).map(([key, value]) => ({
    name: key,
    id: value,
  }));

  useEffect(() => {
    if (user) {
      setValue("fullname", user.fullname);
      setValue("email", user.email);
      setValue("phone", user.phone || "");
      setValue("dateOfBirth", formatDate(user.dateOfBirth || "", "input"));
    }
  }, [user, setValue]);

  const requiredFields1 = useMemo(
    () => ["fullname", "email", "dateOfBirth", "gender", "bloodGroup"],
    []
  );
  const requiredFields2 = useMemo(
    () => [
      "address",
      "emergencyContact",
      "emergencyContactPhone",
      "emergencyContactRelationship",
    ],
    []
  );
  const formValues = watch();
  useEffect(() => {
    const currentRequiredFields =
      currentStep === 1 ? requiredFields1 : requiredFields2;
    const hasEmptyFields = currentRequiredFields.some(
      (field) => !formValues[field] || formValues[field] === ""
    );
    const hasErrors = currentRequiredFields.some((field) => errors[field]);
    setField(hasEmptyFields || hasErrors);
  }, [currentStep, errors, formValues, requiredFields1, requiredFields2]);

  const handleStep = () => {
    if (currentStep === 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <>
      <h1 className="text-xl md:text-2xl font-bold pb-5">Patient Onboard</h1>
      <div className="bg-white border-base-300 rounded-2xl max-w-[600px] border p-6 flex flex-col justify-center ">
        <h1 className="text-center pb-5">
          Hello
          <span className="font-bold mx-1">{user?.fullname}</span>, Please
          complete your patient profile.
        </h1>
        <ul className="steps">
          <li
            className={`step w-full ${
              currentStep === 1 ? "step-primary" : ""
            } `}
          >
            Details
          </li>
          <li
            className={`step w-full ${
              currentStep === 2 ? "step-primary" : ""
            } `}
          >
            Contact
          </li>
          <li
            className={`step w-full ${
              currentStep === 3 ? "step-primary" : ""
            } `}
          >
            Save
          </li>
        </ul>
        <form
          className="md:grid grid-cols-12 gap-4"
          onSubmit={handleSubmit(onSubmit)}
        >
          {currentStep === 1 && (
            <>
              {/* fullname */}
              <div className="col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">
                    What is your name?
                  </legend>
                  <input
                    type="text"
                    className="input"
                    placeholder="Type here"
                    {...register("fullname")}
                  />
                </fieldset>
                {errors.fullname?.message && (
                  <span className="text-xs text-red-500">
                    {errors.fullname?.message}
                  </span>
                )}
              </div>
              {/* email */}
              <div className="col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Email</legend>
                  <input
                    type="email"
                    className="input"
                    placeholder="Type here"
                    {...register("email")}
                  />
                </fieldset>
              </div>
              {/* phone */}
              <div className="col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Phone Number</legend>
                  <input
                    type="tel"
                    className="input"
                    placeholder="Type here"
                    {...register("phone")}
                  />
                </fieldset>
              </div>
              {/* DOB */}
              <div className="col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Date of birth</legend>
                  <input
                    type="date"
                    className="input"
                    placeholder="Type here"
                    {...register("dateOfBirth")}
                  />
                </fieldset>
              </div>
              {/* Gender */}
              <div className="col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Gender</legend>
                  <select
                    defaultValue="Pick a color"
                    className="select"
                    {...register("gender")}
                  >
                    <option disabled={true}>Select Gender</option>
                    <option>Crimson</option>
                    <option>Amber</option>
                    <option>Velvet</option>
                  </select>
                  <input
                    type="text"
                    className="input"
                    placeholder="Type here"
                    {...register("gender")}
                  />
                </fieldset>
              </div>
              {/* BOG */}
              <div className="col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">
                    What is your name?
                  </legend>
                  <input
                    type="text"
                    className="input"
                    placeholder="Type here"
                    {...register("bloodGroup")}
                  />
                </fieldset>
              </div>
            </>
          )}
          {currentStep === 2 && (
            <>
              {/* address */}
              <div className="col-span-12">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Address</legend>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="Address"
                    {...register("address")}
                  />
                </fieldset>
              </div>
              {/* emergency contact */}
              <div className="col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Emergency contact</legend>
                  <input
                    type="text"
                    className="input"
                    placeholder="Emergency contact"
                    {...register("emergencyContact")}
                  />
                </fieldset>
              </div>
              {/* emergency contact phone */}
              <div className="col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">
                    Emergency contact phone
                  </legend>
                  <input
                    type="text"
                    className="input"
                    placeholder="Emergency contact phone"
                    {...register("emergencyContactPhone")}
                  />
                </fieldset>
              </div>
              {/* emergency contact relationship */}
              <div className="col-span-6">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">
                    Emergency contact relationship
                  </legend>
                  <input
                    type="text"
                    className="input"
                    placeholder="Emergency contact relationship"
                    {...register("emergencyContactRelationship")}
                  />
                </fieldset>
              </div>
            </>
          )}
          {/* button */}
          <div className="col-span-12 flex md:justify-end mt-5 md:mt-0">
            {currentStep === 1 && (
              <button
                className="btn bg-zinc-800 font-bold text-white w-[140px]"
                onClick={handleStep}
                disabled={field}
              >
                Next
              </button>
            )}
            {currentStep === 2 && (
              <div className="flex justify-end gap-4">
                <button
                  className="btn bg-zinc-800 font-bold text-white w-[140px]"
                  onClick={handleStep}
                >
                  Previous
                </button>
                <button
                  className="btn bg-blue-500 hover:font font-bold text-white w-[140px]"
                  disabled={isSubmitting || field}
                >
                  {isSubmitting ? "Saving..." : "Save"}
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
    </>
  );
}
