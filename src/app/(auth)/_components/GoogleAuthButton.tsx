import { auth } from "@/firebase";
import { Button } from "@/src/components/ui/button";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useRouter } from "next/navigation";
import { FcGoogle } from "react-icons/fc";

export function GoogleAuthButton({ title }: { title: string }) {
  const router = useRouter();

  const handleClick = async () => {
    await signInWithPopup(auth, new GoogleAuthProvider());
    router.push("/");
  };

  return (
    <Button
      variant="outline"
      type="button"
      className="w-full cursor-pointer"
      onClick={handleClick}
    >
      <FcGoogle />
      {title}
    </Button>
  );
}
