"use client";
import { auth } from "@/firebase";
import { useAuth } from "@/src/hooks/useAuth";
import { signOut } from "firebase/auth";
import Image from "next/image";
import Link from "next/link";
import { IconUser } from "../icons/IconUser";
import { useState } from "react";
import { cn } from "@/src/lib/utils";

export function Account() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="hidden items-center justify-center md:flex">
        {user ? (
          <Image
            src={user.photoURL ?? "/images/user-default.jpg"}
            alt="Avatar"
            width={35}
            height={35}
            className="size-8.75 shrink-0 rounded-full object-cover"
            onClick={() => setOpen(true)}
          />
        ) : (
          <Link href="/login">
            <IconUser className="fill-primary size-7.5 shrink-0 lg:size-8.75" />
          </Link>
        )}

        <div className="ml-1.5 hidden min-w-0 flex-col lg:flex">
          <span className="text-sm">Tài khoản</span>
          {user ? (
            <span
              className="text-primary max-w-37.5 truncate text-sm font-bold"
              onClick={() => setOpen(true)}
            >
              {user.displayName || user.email}
            </span>
          ) : (
            <Link href="/login">
              <span className="text-primary text-sm font-bold hover:cursor-pointer">
                Đăng nhập
              </span>
            </Link>
          )}
        </div>
      </div>

      {user && (
        <div
          className={cn(
            "invisible absolute right-0 hidden origin-top scale-0 bg-white opacity-0 [box-shadow:0_0_5px_rgba(0,0,0,0.3)] transition-all duration-200 ease-in-out md:top-12 md:block lg:top-13",
            open && "visible scale-100 opacity-100",
          )}
        >
          <div className="absolute -top-3 h-5 w-full"></div>
          <div className="absolute -top-4 [border-width:8px_13px] border-solid border-[transparent_transparent_white_transparent] drop-shadow-[0_-1px_1px_rgba(0,0,0,0.15)] md:right-1.5 lg:right-10"></div>
          <ul className="min-w-37.5 cursor-pointer px-3.75 text-sm leading-10 whitespace-nowrap">
            <li className="hover:text-primary">Thông tin tài khoản</li>
            <li className="hover:text-primary">Đơn mua</li>
            <li className="hover:text-primary" onClick={() => signOut(auth)}>
              Đăng xuất
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
