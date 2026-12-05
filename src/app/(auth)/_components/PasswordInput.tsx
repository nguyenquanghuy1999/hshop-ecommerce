"use client";

import { FieldLabel } from "@/src/components/ui/field";
import { Input } from "@/src/components/ui/input";
import Link from "next/link";
import { useState } from "react";
import { FaEyeSlash } from "react-icons/fa";
import { IoEyeSharp } from "react-icons/io5";

type PasswordInputProps = {
  label: string;
  forgotPassword?: boolean;
};

export default function PasswordInput({
  label,
  forgotPassword = false,
  ...props
}: PasswordInputProps & React.ComponentProps<typeof Input>) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <>
      <div className="flex items-center">
        <FieldLabel htmlFor={props.id}>{label}</FieldLabel>
        {forgotPassword && (
          <Link
            href="#"
            className="ml-auto text-sm underline-offset-4 hover:underline"
          >
            Quên mật khẩu?
          </Link>
        )}
      </div>
      <div className="focus-within:border-ring focus-within:ring-ring/50 flex items-center rounded-lg border focus-within:ring-3">
        <Input
          type={isPasswordVisible ? "text" : "password"}
          className="border-none focus-visible:border-none focus-visible:ring-transparent"
          {...props}
        />
        <button
          type="button"
          className="flex w-10 cursor-pointer justify-center"
          onClick={() => setIsPasswordVisible((prev) => !prev)}
          aria-label={isPasswordVisible ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
        >
          {isPasswordVisible ? <IoEyeSharp /> : <FaEyeSlash />}
        </button>
      </div>
    </>
  );
}
