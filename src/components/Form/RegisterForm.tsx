"use client";
import React, { useState } from "react";
import { Form, FormikProvider, useFormik } from "formik";
import { RegisterFormModel } from "../config/models";
import { useRouter } from "next/navigation";
import { AUTH_EMAIL, AUTH_TOKEN_KEY } from "@constants";
import Cookies from "js-cookie";
import FormToast from "../Reusables/Toast/SigninToast";
import { useMutation } from "react-query";
import { APICall } from "@utils";
import { register } from "@utils/endpoints";
import { ImSpinner2 } from "react-icons/im";
import TextInput from "../Reusables/TextInput";
import Link from "next/link";

interface FormValues {
  first_name: string;
  last_name: string;
  email: string;
  username: string;
  password: string;
}

const RegisterForm = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const signUpMutation = useMutation(
    async (value: FormValues) => {
      const response = await APICall(register, value, true, true);
      return response?.data;
    },
    {
      onSuccess: async (data) => {
        const accessToken = data?.token;
        const userEmail = data?.email;
        if (accessToken && userEmail) {
          Cookies.set(AUTH_TOKEN_KEY, accessToken);
          Cookies.set(AUTH_EMAIL, userEmail);
          FormToast({ message: "Registration successful! Welcome!", success: true });
          formik.resetForm();
          router.push("/user/dashboard");
        } else {
          FormToast({ message: "Registration failed. Please try again.", success: false });
        }
      },
      onError: (error: any) => {
        FormToast({ message: error?.response?.data?.message || "Registration failed", success: false });
      },
    },
  );

  const formik = useFormik({
    initialValues: { first_name: "", last_name: "", email: "", username: "", password: "" },
    validationSchema: RegisterFormModel,
    onSubmit: async (values) => { await signUpMutation.mutateAsync(values); },
  });

  const inputClass = (touched: boolean | undefined, error: string | undefined) =>
    `w-full bg-[#050608] border ${touched && error ? "border-red-500/60" : "border-neutral-800"} text-neutral-300 text-[11px] px-3 py-3 outline-none focus:border-neutral-600 font-mono placeholder:text-neutral-700 transition-colors`;

  return (
    <div className="flex flex-col w-full max-w-lg bg-[#0d0e12] border border-neutral-800/60 p-8">

      {/* Header */}
      <div className="mb-8 pb-5 border-b border-neutral-800/60">
        <p className="text-[9px] font-black tracking-[0.3em] text-neutral-600 uppercase font-mono mb-2">NEW ACCOUNT</p>
        <h1 className="text-xl font-black tracking-[0.2em] text-white uppercase font-mono">REGISTER</h1>
        <p className="text-[11px] text-neutral-500 font-mono mt-1 tracking-wide">Create your account to get started</p>
      </div>

      <FormikProvider value={formik}>
        <Form className="flex flex-col gap-5">

          {/* First + Last name */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black tracking-[0.25em] text-neutral-500 uppercase font-mono">
                First Name <span className="text-red-500">*</span>
              </label>
              <TextInput
                id="first_name"
                placeholder="John"
                type="text"
                className={inputClass(formik.touched.first_name, formik.errors.first_name)}
              />
              {formik.touched.first_name && formik.errors.first_name && (
                <span className="text-[9px] text-red-500 font-mono">{formik.errors.first_name}</span>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black tracking-[0.25em] text-neutral-500 uppercase font-mono">
                Last Name <span className="text-red-500">*</span>
              </label>
              <TextInput
                id="last_name"
                placeholder="Doe"
                type="text"
                className={inputClass(formik.touched.last_name, formik.errors.last_name)}
              />
              {formik.touched.last_name && formik.errors.last_name && (
                <span className="text-[9px] text-red-500 font-mono">{formik.errors.last_name}</span>
              )}
            </div>
          </div>

          {/* Username + Email */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black tracking-[0.25em] text-neutral-500 uppercase font-mono">
                Username <span className="text-red-500">*</span>
              </label>
              <TextInput
                id="username"
                placeholder="john_doe"
                type="text"
                className={inputClass(formik.touched.username, formik.errors.username)}
              />
              {formik.touched.username && formik.errors.username && (
                <span className="text-[9px] text-red-500 font-mono">{formik.errors.username}</span>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black tracking-[0.25em] text-neutral-500 uppercase font-mono">
                Email Address <span className="text-red-500">*</span>
              </label>
              <TextInput
                id="email"
                placeholder="you@example.com"
                type="email"
                className={inputClass(formik.touched.email, formik.errors.email)}
              />
              {formik.touched.email && formik.errors.email && (
                <span className="text-[9px] text-red-500 font-mono">{formik.errors.email}</span>
              )}
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-black tracking-[0.25em] text-neutral-500 uppercase font-mono">
              Password <span className="text-red-500">*</span>
            </label>
            <TextInput
              id="password"
              placeholder="Create a strong password"
              type={showPassword ? "text" : "password"}
              showPasswordIcon
              showPassword={showPassword}
              togglePasswordVisibility={() => setShowPassword(!showPassword)}
              passwordIconClassname="text-neutral-600 hover:text-neutral-400 text-base"
              className={inputClass(formik.touched.password, formik.errors.password)}
            />
            {formik.touched.password && formik.errors.password && (
              <span className="text-[9px] text-red-500 font-mono">{formik.errors.password}</span>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!formik.isValid || signUpMutation.isLoading}
            className="w-full bg-white hover:bg-neutral-200 disabled:bg-neutral-800 disabled:text-neutral-600 text-black text-[10px] font-black uppercase tracking-widest py-3 transition-colors duration-200 font-mono flex items-center justify-center gap-2 mt-1"
          >
            {signUpMutation.isLoading
              ? <><ImSpinner2 className="animate-spin" /> Creating account...</>
              : "Create Account"}
          </button>

          {/* Login link */}
          <p className="text-center text-[10px] text-neutral-600 font-mono tracking-wider mt-1">
            Already have an account?{" "}
            <Link href="/user/login" className="text-neutral-300 hover:text-white transition-colors font-black">
              Sign In
            </Link>
          </p>

        </Form>
      </FormikProvider>
    </div>
  );
};

export default RegisterForm;
