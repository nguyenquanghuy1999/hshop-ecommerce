import { Button } from "@/src/components/ui/button";
import { Field } from "@/src/components/ui/field";

export function AuthSubmitButton({
  children,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Field>
      <Button type="submit" className="w-full cursor-pointer" {...props}>
        {children}
      </Button>
    </Field>
  );
}
