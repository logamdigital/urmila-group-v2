"use client";
import Form from "./Form";

export default function FormModel({ isFormActive, setIsFormActive }) {
  return (
    <div
      className={`${isFormActive} inset-0 w-full h-screen bg-black/50 flex justify-center items-center z-50 transition-all duration-200`}
    >
      <div className="w-11/12 lg:w-[600px] max-h-[90vh] overflow-y-auto bg-white border border-gray-200 shadow-xl">
        {/* Header */}
        <div className="bg-[#1a365d] px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white">Send Enquiry</h3>
            <p className="text-white/70 text-sm">Fill out the form and we'll get back to you</p>
          </div>
          <button
            onClick={() => setIsFormActive("hidden")}
            className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form Content */}
        <div className="p-6 lg:p-8">
          <Form />
        </div>
      </div>
    </div>
  );
}
