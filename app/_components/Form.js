"use client";
import { Formik } from "formik";
import { usePathname } from "next/navigation";
import { useState } from "react";
import jsonData from "../data.json";
import Loader from "./Loader";

const ErrorText = ({ children }) => (
  <p className="text-red-500 text-sm mt-1">{children}</p>
);

const companies = jsonData.companies;
const products = jsonData.products;

export default function Form() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const path = usePathname();
  return (
    <>
      {!formSubmitted ? (
        <div className="w-full cursor-default">
          <Formik
            initialValues={{
              fullName: "",
              phone: "",
              email: "",
              city: "",
              query: "",
            }}
            validate={(values) => {
              const errors = {};
              if (!values.email) {
                errors.email = "Required";
              } else if (
                !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
              ) {
                errors.email = "Invalid email address";
              }

              if (!values.fullName) {
                errors.fullName = "Required";
              }

              if (!values.phone) {
                errors.phone = "Required";
              }

              if (!values.city) {
                errors.city = "Required";
              }

              return errors;
            }}
            onSubmit={async (values, { resetForm, setSubmitting }) => {
              try {
                console.log("reached onSubmit");
                console.log(values);
                const absolutePathArr = path.split("/");
                const absolutePath =
                  absolutePathArr[absolutePathArr.length - 1];
                console.log(absolutePath);

                let formData = {
                  fullName: { label: "Name", data: values.fullName },
                  phone: { label: "Phone", data: values.phone },
                  email: { label: "Email", data: values.email },
                  city: { label: "City", data: values.city },
                  query: { label: "Message", data: values.query },
                };

                let receiverEmail = companies[0].email;

                if (absolutePath != "contact-us") {
                  const company = companies?.find((item) =>
                    item.productIds.includes(absolutePath)
                  );
                  receiverEmail = company.email;

                  formData.product = {
                    label: "Product",
                    data: absolutePath
                      .split("-")
                      .map((j) => j.toUpperCase())
                      .join(" "),
                  };
                }

                console.log("receiverEmail ==> ", receiverEmail);
                const apiRes = await fetch("/api/submitForm", {
                  method: "POST",
                  body: JSON.stringify({
                    formData: formData,
                    receiver: receiverEmail,
                  }),
                });

                setSubmitting(false);
                resetForm({ values: "" });
                setFormSubmitted(true);
              } catch (error) {
                console.log("form error", error.message);
                return error;
              }
            }}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
              isSubmitting,
            }) => (
              <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-[#1a365d] mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.fullName}
                      placeholder="John Doe"
                      required
                      className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a365d] focus:border-transparent transition-all"
                    />
                    {errors.fullName && touched.fullName && (
                      <ErrorText>{errors.fullName}</ErrorText>
                    )}
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#1a365d] mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.phone}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a365d] focus:border-transparent transition-all"
                      required
                    />
                    {errors.phone && touched.phone && (
                      <ErrorText>{errors.phone}</ErrorText>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#1a365d] mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.email}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a365d] focus:border-transparent transition-all"
                      required
                    />
                    {errors.email && touched.email && (
                      <ErrorText>{errors.email}</ErrorText>
                    )}
                  </div>
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-[#1a365d] mb-2">
                      City <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.city}
                      placeholder="Mumbai"
                      className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a365d] focus:border-transparent transition-all"
                      required
                    />
                    {errors.city && touched.city && (
                      <ErrorText>{errors.city}</ErrorText>
                    )}
                  </div>
                </div>
                <div>
                  <label htmlFor="query" className="block text-sm font-medium text-[#1a365d] mb-2">
                    Message
                  </label>
                  <textarea
                    id="query"
                    name="query"
                    rows={4}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.query}
                    placeholder="Tell us about your requirements..."
                    className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a365d] focus:border-transparent transition-all resize-none"
                  />
                </div>
                <button
                  disabled={isSubmitting}
                  className="w-full md:w-auto px-8 py-3 bg-[#1a365d] text-white font-medium hover:bg-[#0f2340] focus:outline-none focus:ring-2 focus:ring-[#1a365d] focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 self-start"
                  type="submit"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  {!isSubmitting && (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  )}
                  {isSubmitting && <Loader />}
                </button>
              </form>
            )}
          </Formik>
        </div>
      ) : (
        <div className="w-full text-center py-12">
          <div className="w-16 h-16 bg-green-100 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-[#1a365d] mb-2">Message Sent!</h2>
          <p className="text-gray-600">
            Thank you for reaching out. We'll get back to you soon.
          </p>
        </div>
      )}
    </>
  );
}
