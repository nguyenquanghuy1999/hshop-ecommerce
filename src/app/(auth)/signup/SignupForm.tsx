"use client";
import { auth } from "@/firebase";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/src/components/ui/field";
import { Input } from "@/src/components/ui/input";
import { FirebaseError } from "firebase/app";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import AuthCard from "../_components/AuthCard";
import { AuthSubmitButton } from "../_components/AuthSubmitButton";
import AuthTerms from "../_components/AuthTerms";
import { GoogleAuthButton } from "../_components/GoogleAuthButton";
import PasswordInput from "../_components/PasswordInput";

type FormValues = {
  email: string;
  pass: string;
  confirmPass: string;
};

export default function SignupForm() {
  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    mode: "all",
  });

  const router = useRouter();

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const pass = watch("pass");
  const confirmPass = watch("confirmPass");

  useEffect(() => {
    if (confirmPass) {
      trigger("confirmPass");
    }
  }, [pass]);

  const onSubmit = async (data: FormValues) => {
    setErrorMessage("");
    try {
      await createUserWithEmailAndPassword(auth, data.email, data.pass);
      setSuccessMessage("Đăng ký thành công");
      setTimeout(() => router.push("/"), 1000);
    } catch (error) {
      if (error instanceof FirebaseError) {
        switch (error.code) {
          case "auth/email-already-in-use":
            setErrorMessage("Email đã được sử dụng");
            break;
          case "auth/invalid-email":
            setErrorMessage("Email không hợp lệ");
            break;
          case "auth/network-request-failed":
            setErrorMessage("Vui lòng kiểm tra kết nối mạng");
            break;
          default:
            setErrorMessage("Đã xảy ra lỗi, vui lòng thử lại");
        }
      } else {
        setErrorMessage("Đã xảy ra lỗi không xác định");
      }
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <AuthCard title="Đăng ký">
        <form onSubmit={handleSubmit(onSubmit)}>
          {errorMessage && (
            <div className="mb-4 rounded-md bg-red-50 p-3 text-center text-sm text-red-600">
              {errorMessage}
            </div>
          )}
          {successMessage && (
            <div className="mb-4 rounded-md bg-green-50 p-3 text-center text-sm text-green-600">
              {successMessage}
            </div>
          )}
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                placeholder="Nhập email"
                {...register("email", {
                  required: "Email không để trống",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Email không hợp lệ",
                  },
                })}
              />
              <p className="text-red-500">{errors.email?.message}</p>
            </Field>
            <Field>
              <PasswordInput
                id="password"
                label="Mật khẩu"
                placeholder="Nhập mật khẩu của bạn"
                {...register("pass", {
                  required: "Mật khẩu không để trống",
                  minLength: {
                    value: 6,
                    message: "Mật khẩu phải có ít nhất 6 ký tự!",
                  },
                })}
              />
              <p className="text-red-500">{errors.pass?.message}</p>
            </Field>
            <Field>
              <PasswordInput
                id="confirm_password"
                label="Nhập lại mật khẩu"
                placeholder="Nhập lại mật khẩu của bạn"
                {...register("confirmPass", {
                  required: "Nhập lại mật khẩu không để trống",
                  validate: (value, formValues) =>
                    value === formValues.pass || "Nhập lại mật khẩu không đúng",
                })}
              />
              <p className="text-red-500">{errors.confirmPass?.message}</p>
            </Field>
            <AuthSubmitButton disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="animate-spin" /> : "Đăng ký"}
            </AuthSubmitButton>
            <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
              Hoặc
            </FieldSeparator>
            <GoogleAuthButton title="Đăng ký bằng Google" />
            <AuthTerms />
            <Field>
              <FieldDescription className="text-center">
                Bạn đã có tài khoản?{" "}
                <Link href="/login" className="text-primary no-underline!">
                  Đăng nhập
                </Link>
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </AuthCard>
    </div>
  );
}
