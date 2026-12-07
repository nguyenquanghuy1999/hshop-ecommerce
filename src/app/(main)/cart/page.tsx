import { Metadata } from "next";
import CartPageWrapper from "./CartPageWrapper";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Giỏ hàng",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function Cart() {
  const cookieStore = await cookies();
  const user = cookieStore.get("account_cache")?.value;

  if (!user) {
    redirect("/login");
  }

  return <CartPageWrapper />;
}
