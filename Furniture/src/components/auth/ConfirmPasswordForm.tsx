import { useState } from "react";
import { Link, useActionData, useNavigation, useSubmit } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "./Password-Input";
import { Icons } from "../Icons";

const FormSchema = z.object({
  password: z
    .string()
    .min(8, "Password must be 8 digits.")
    .max(8, "Password must be 8 digits.")
    .regex(/^\d+$/, "Password must be numbers"),
  confirmPassword: z
    .string()
    .min(8, "Password must be 8 digits.")
    .max(8, "Password must be 8 digits.")
    .regex(/^\d+$/, "Password must be numbers"),
});

export function ConfirmPasswordForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const submit = useSubmit();
  const navigation = useNavigation();
  const actionData = useActionData() as { error?: string } | undefined;
  const [clientError, setClientError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  function onSubmit(values: z.infer<typeof FormSchema>) {
    if (values.password !== values.confirmPassword) {
      setClientError("Passwords do not match.");
      return;
    }
    setClientError(null);
    submit(values, { method: "post", action: "/register/confirm-password" });
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2">
          <Link to="#" className="flex flex-col items-center gap-2 font-medium">
            <div className="flex h-8 w-8 items-center justify-center rounded-md">
              <Icons.logo className="mr-2 h-6 w-6" aria-hidden="true" />
            </div>
            <span className="sr-only">Confirm Password</span>
          </Link>
          <h1 className="text-xl font-bold">Please confirm your password</h1>
          <div className="text-center text-sm">
            Passwords must be 8 digits long and contain only numbers. They must
            match.
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="grid gap-2">
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
              autoComplete="off"
            >
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium">
                  Password
                </label>
                <PasswordInput
                  id="password"
                  required
                  maxLength={8}
                  inputMode="numeric"
                  {...form.register("password")}
                />
                {form.formState.errors.password && (
                  <p className="text-xs text-red-400">
                    {form.formState.errors.password.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="confirmPassword"
                  className="text-sm font-medium"
                >
                  Confirm Password
                </label>
                <PasswordInput
                  id="confirmPassword"
                  required
                  maxLength={8}
                  inputMode="numeric"
                  {...form.register("confirmPassword")}
                />
                {form.formState.errors.confirmPassword && (
                  <p className="text-xs text-red-400">
                    {form.formState.errors.confirmPassword.message}
                  </p>
                )}
              </div>
              {actionData && (
                <div className="flex gap-2">
                  <p className="text-xs text-red-400">{actionData?.error}</p>
                  <Link
                    to="/register"
                    className="text-xs underline underline-offset-4"
                  >
                    Go back to register
                  </Link>
                </div>
              )}
              {clientError && (
                <p className="text-xs text-red-400">{clientError}</p>
              )}
              <div className="grid gap-4">
                <Button
                  type="submit"
                  className="mt-4 w-full"
                  disabled={navigation.state === "submitting"}
                >
                  {navigation.state === "submitting"
                    ? "Submitting..."
                    : "Confirm"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
