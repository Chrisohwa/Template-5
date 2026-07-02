"use client";
import React, { useState, useTransition } from "react";
import { Form, FormikProvider, useFormik } from "formik";
import { LoginFormModel } from "../config/models";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { AUTH_EMAIL, AUTH_TOKEN_KEY } from "@constants";
import Cookies from "js-cookie";
import { ImSpinner2 } from "react-icons/im";
import { useMutation, useQueryClient } from "react-query";
import { login } from "@utils/endpoints";
import { APICall } from "@utils";
import { useAppDispatch } from "../hooks";
import { authLogin } from "../Redux/Auth";
import Link from "next/link";
import FormToast from "../Reusables/Toast/SigninToast";
import TextInput from "../Reusables/TextInput";
import GlobalLoader from "../modal/GlobalLoader";

interface FormValues {
  email: string;
  password: string;
}

const LoginForm = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const queryClient = useQueryClient();
  const [isPending, startTransition] = useTransition();

  const loginMutation = useMutation(
    async (value: FormValues) => {
      const response = await APICall(login, [value], true, true);
      return response?.data;
    },
    {
      onSuccess: async (data, variable: FormValues) => {
        const accessToken = data?.data?.token;
        const userData: UserType = data?.data?.user;
        if (accessToken && userData?.roles[0] === "customer") {
          Cookies.set(AUTH_TOKEN_KEY, accessToken);
          Cookies.set(AUTH_EMAIL, userData?.email);
          dispatch(authLogin({ token: accessToken, user: userData }));
          queryClient.invalidateQueries("customer");
          startTransition(() => { router.push("/"); });
        } else {
          FormToast({ message: "Login failed. Please check your credentials.", success: false });
        }
      },
      onError: (error: any) => {
        FormToast({ message: error?.response?.data?.message || "Login failed. Please try again.", success: false });
      },
    },
  );

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: LoginFormModel,
    onSubmit: async (values) => { loginMutation.mutateAsync(values); },
  });

  const inputClass = (touched: boolean | undefined, error: string | undefined) =>
    `w-full bg-[#050608] border ${touched && error ? "border-red-500/60" : "border-neutral-800"} text-neutral-300 text-[11px] px-3 py-3 outline-none focus:border-neutral-600 font-mono placeholder:text-neutral-700 transition-colors`;

  return (
    <>
      <div className="flex flex-col w-full max-w-md bg-[#0d0e12] border border-neutral-800/60 p-8">

        {/* Header */}
        <div className="mb-8 pb-5 border-b border-neutral-800/60">
          <p className="text-[9px] font-black tracking-[0.3em] text-neutral-600 uppercase font-mono mb-2">ACCOUNT ACCESS</p>
          <h1 className="text-xl font-black tracking-[0.2em] text-white uppercase font-mono">SIGN_IN</h1>
          <p className="text-[11px] text-neutral-500 font-mono mt-1 tracking-wide">Enter your credentials to continue</p>
        </div>

        <FormikProvider value={formik}>
          <Form className="flex flex-col gap-5">

            {/* Email */}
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

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-black tracking-[0.25em] text-neutral-500 uppercase font-mono">
                Password <span className="text-red-500">*</span>
              </label>
              <TextInput
                id="password"
                placeholder="Enter your password"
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

            {/* Forgot password */}
            <div className="flex justify-end -mt-2">
              <Link href="/user/forget-password"
                className="text-[9px] font-black tracking-widest uppercase text-neutral-500 hover:text-white transition-colors font-mono">
                Forgot Password?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={!formik.isValid || loginMutation.isLoading}
              className="w-full bg-white hover:bg-neutral-200 disabled:bg-neutral-800 disabled:text-neutral-600 text-black text-[10px] font-black uppercase tracking-widest py-3 transition-colors duration-200 font-mono flex items-center justify-center gap-2 mt-1"
            >
              {loginMutation.isLoading
                ? <><ImSpinner2 className="animate-spin" /> Signing in...</>
                : "Sign In"}
            </button>

            {/* Register link */}
            <p className="text-center text-[10px] text-neutral-600 font-mono tracking-wider mt-1">
              Don't have an account?{" "}
              <Link href="/user/register" className="text-neutral-300 hover:text-white transition-colors font-black">
                Register
              </Link>
            </p>

          </Form>
        </FormikProvider>
      </div>

      <GlobalLoader isPending={isPending} />
    </>
  );
};

export default LoginForm;
