import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AboutNgoForm from "./AboutNgo";
import OwnerDetails from "./OwnerDetails";
import { ngoService } from "../../../service/ngoService";

const NgoDetails = () => {

  const [formData, setFormData] = useState({
    ngoName: "",
    description: "",
    city: "",
    established: "",
    logo: null,
    category: "",

    ownerName: "",
    ownerProfile: null,
    ownerEmail: "",
    ownerPhone: "",
  });

  const steps = ["About", "Owner Details"];
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const navigate = useNavigate();


  const handleSubmit=async()=>{

    console.log(formData)

    try{

      const data=await ngoService.createNgo(formData)
      console.log(data)

      navigate(`/ngo-dash/${data.ngo._id}`)
    }
    catch(err){
      console.log(err)
    }
  }

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setSubmitted(false);
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] || null : value,
    }));
  };

  const nextStep = () => {
    setStep((prev) => Math.min(prev + 1, steps.length));
  };

  const prevStep = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };



  

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
        {/* Header & 2-Step Progress */}
        <div className="px-6 py-5 bg-gray-50 border-b border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold text-gray-800">
              Create NGO Profile
            </h2>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
              Step {step} of {steps.length}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {steps.map((label, index) => {
              const stepNumber = index + 1;
              const activeOrDone = stepNumber <= step;
              return (
                <div key={label} className="space-y-1.5">
                  <div
                    className={`h-1.5 rounded-full transition-colors ${
                      activeOrDone ? "bg-blue-600" : "bg-gray-200"
                    }`}
                  />
                  <p
                    className={`text-xs font-medium ${
                      stepNumber === step ? "text-blue-600" : "text-gray-500"
                    }`}
                  >
                    {stepNumber}. {label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Body */}
        <div className="p-6">
          {submitted && (
            <div className="mb-4 rounded-md bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
              NGO profile submitted successfully!
            </div>
          )}

          {step === 1 && (
            <AboutNgoForm
              initialData={formData}
              //setFormData={setFormData}
              handleChange={handleChange}
              nextStep={nextStep}
            />
          )}

          {step === 2 && (
            <OwnerDetails
              initialData={formData}
              //setFormData={setFormData}
              handleChange={handleChange}
              //onSubmit={handleFinalSubmit}
            />
          )}

          {/* Back / Submit Footer */}
          {step > 1 && (
            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
              <button
                type="button"
                onClick={prevStep}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition cursor-pointer"
              >
                Previous
              </button>

              {step === steps.length && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="px-5 py-2 text-sm font-medium text-white bg-emerald-600 rounded-md hover:bg-emerald-700 transition cursor-pointer"
                >
                  Save NGO Profile
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NgoDetails;
