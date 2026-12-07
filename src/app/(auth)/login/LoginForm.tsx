"use client";
import { cn } from "cn";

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
import { signInWithEmailAndPassword } from "firebase/auth";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import AuthCard from "../_components/AuthCard";
import { AuthSubmitButton } from "../_components/AuthSubmitButton";
import AuthTerms from "../_components/AuthTerms";
import { GoogleAuthButton } from "../_components/GoogleAuthButton";
import PasswordInput from "../_components/PasswordInput";

type FormValues = {
  email: string;
  pass: string;
};

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    mode: "all",
  });

  const router = useRouter();

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const onSubmit = async (data: FormValues) => {
    setErrorMessage("");
    try {
      await signInWithEmailAndPassword(auth, data.email, data.pass);
      setSuccessMessage("Đăng nhập thành công");
      setTimeout(() => router.back(), 500);
    } catch (error) {
      if (error instanceof FirebaseError) {
        switch (error.code) {
          case "auth/too-many-requests":
            setErrorMessage(`Quyền truy cập vào tài khoản này đã tạm 
            thời bị vô hiệu hóa do nhiều lần đăng nhập không thành công. 
            Bạn có thể thử lại sau vài phút.`);
            break;
          case "auth/network-request-failed":
            setErrorMessage("Vui lòng kiểm tra kết nối mạng");
            break;
          case "auth/user-not-found":
          case "auth/wrong-password":
            setErrorMessage("Email hoặc mật khẩu không đúng");
            break;
          default:
            setErrorMessage("Đã xảy ra lỗi. Vui lòng thử lại sau");
        }
      } else {
        setErrorMessage("Đã xảy ra lỗi không xác định");
      }
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <AuthCard title="Đăng nhập">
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
                forgotPassword
                {...register("pass", {
                  required: "Mật khẩu không để trống",
                })}
              />
              <p className="text-red-500">{errors.pass?.message}</p>
            </Field>
            <AuthSubmitButton disabled={isSubmitting}>
              {isSubmitting ? (
                <Loader2 className="animate-spin" />
              ) : (
                "Đăng nhập"
              )}
            </AuthSubmitButton>
            <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
              Hoặc
            </FieldSeparator>
            <GoogleAuthButton title="Đăng nhập bằng Google" />
            <AuthTerms />
            <Field>
              <FieldDescription className="text-center">
                Bạn chưa có tài khoản?{" "}
                <Link
                  href="/signup"
                  replace
                  className="text-primary no-underline!"
                >
                  Đăng ký ngay
                </Link>
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </AuthCard>
    </div>
  );
}
