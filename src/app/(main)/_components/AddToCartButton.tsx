"use client";
import { Button } from "@/src/components/ui/button";
import { useCartStore } from "@/src/stores/useCartStore";
import { Product } from "@/src/types";
import { IconCart } from "../../../components/shared/icons/IconCart";
import { toast } from "@/src/components/ui/toast";
import { useAuth } from "@/src/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const { user } = useAuth();
  const route = useRouter();

  const handleClick = () => {
    if (!user) {
      route.push("/login");
      return;
    }
    addItem(product, 1);
    toast.add({
      type: "success",
      description: "Thêm vào giỏ hàng thành công",
      timeout: 3000,
    });
  };

  return (
    <Button className="cursor-pointer" onClick={handleClick}>
      <IconCart className="size-5.75 fill-white stroke-white" />
    </Button>
  );
}
