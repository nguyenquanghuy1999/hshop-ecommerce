"use client";
import { auth } from "@/firebase";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion";
import { Button } from "@/src/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerTrigger,
} from "@/src/components/ui/drawer";
import { navList } from "@/src/config";
import { useAuth } from "@/src/hooks/useAuth";
import { cn } from "@/src/lib/utils";
import { Category } from "@/src/types";
import { signOut } from "firebase/auth";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AiOutlineHome, AiOutlineInfoCircle } from "react-icons/ai";
import { BiCategory } from "react-icons/bi";
import { IoMdClose } from "react-icons/io";
import { IoNewspaperOutline } from "react-icons/io5";
import { LuBriefcaseBusiness, LuCircleUserRound } from "react-icons/lu";
import { MdOutlineMail } from "react-icons/md";
import { RiMenu2Fill } from "react-icons/ri";
import CategoryList from "../CategoryList";
import Hotline from "../Hotline";

const icons = [
  AiOutlineHome,
  AiOutlineInfoCircle,
  IoNewspaperOutline,
  LuBriefcaseBusiness,
  MdOutlineMail,
];

export default function MenuWrapper({
  categories,
}: {
  categories: Category[];
}) {
  const { user } = useAuth();

  const [open, setOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => setOpen(false);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="text-primary relative top-1.25 text-[30px] md:hidden">
      <Drawer open={open} onOpenChange={setOpen} swipeDirection="left">
        <DrawerTrigger
          render={
            <Button variant="secondary" onClick={() => setOpen(true)}>
              <RiMenu2Fill className="text-primary size-7.5" />
            </Button>
          }
        />
        <DrawerContent>
          <div className="mt-2 mr-3 ml-auto p-2" onClick={() => setOpen(false)}>
            <IoMdClose className="size-7.5 text-[#333]" />
          </div>
          <div className="mt-2 flex-1 overflow-y-scroll p-4 text-base font-medium">
            <Accordion className="max-w-lg">
              <AccordionItem>
                <AccordionTrigger className="flex items-center text-[17px]">
                  <BiCategory />
                  <span className="ml-2">Danh mục sản phẩm</span>
                </AccordionTrigger>
                <AccordionContent>
                  <CategoryList categories={categories} setOpen={setOpen} />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <ul className="mt-7 text-[17px]">
              {navList.map((item, index) => {
                const Icon = icons[index];
                return (
                  <li
                    key={index}
                    className="border-primary-light flex items-center border-t py-4"
                  >
                    <Icon />
                    <span className="pl-2">{item}</span>
                  </li>
                );
              })}
              <li
                tabIndex={0}
                className="border-primary-light relative border-t py-4"
                onClick={() => setIsAccountMenuOpen(true)}
                onBlur={() => setIsAccountMenuOpen(false)}
              >
                {user ? (
                  <div className="flex items-center">
                    <Image
                      src={user.photoURL ?? "/images/user-default.jpg"}
                      alt="Avatar"
                      width={20}
                      height={20}
                      className="size-5 shrink-0 rounded-full object-cover"
                    />
                    <span className="text-primary max-w-47.5 truncate pl-2 text-sm font-bold">
                      {user.displayName || user.email}
                    </span>
                  </div>
                ) : (
                  <Link href="/login" className="flex items-center">
                    <LuCircleUserRound />
                    <span className="pl-2">Đăng nhập</span>
                  </Link>
                )}
                {user && (
                  <div
                    className={cn(
                      "invisible absolute top-12 origin-top scale-0 bg-white opacity-0 [box-shadow:0_0_5px_rgba(0,0,0,0.3)] transition-all duration-200 ease-in-out",
                      isAccountMenuOpen && "visible scale-100 opacity-100",
                    )}
                  >
                    <div className="absolute -top-3 h-5 w-full"></div>
                    <div className="absolute -top-4 right-[50%] translate-x-1/2 [border-width:8px_13px] border-solid border-[transparent_transparent_white_transparent] drop-shadow-[0_-1px_1px_rgba(0,0,0,0.15)]"></div>
                    <ul className="min-w-37.5 cursor-pointer px-3.75 text-sm leading-10">
                      <li>Thông tin tài khoản</li>
                      <li>Đơn mua</li>
                      <li onClick={() => signOut(auth)}>Đăng xuất</li>
                    </ul>
                  </div>
                )}
              </li>
            </ul>
            <Hotline isMenu className="mt-13" />
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
