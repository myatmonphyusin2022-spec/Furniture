import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Link, useActionData, useNavigation, useSubmit } from "react-router";
import { REGEXP_ONLY_DIGITS } from "input-otp";

import { Icons } from "@/components/Icons";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp";

const FormSchema = z.object({
  otp: z
    .string()
    .min(6, "Your one-time password must be 6 characters.")
    .max(6, "Your one-time password must be 6 characters.")
    .regex(/^\d+$/, "OTP must contain only digits."),
});

export function InputOTPForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const submit = useSubmit();
  const navigation = useNavigation();
  const actionData = useActionData() as { error?: string } | undefined;
  const isSubmitting = navigation.state === "submitting";

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      otp: "",
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    submit(data, { method: "POST", action: "/register/otp" });
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2">
          <Link to="#" className="flex flex-col items-center gap-2 font-medium">
            <div className="flex h-8 w-8 items-center justify-center rounded-md">
              <Icons.logo className="mr-2 h-6 w-6" aria-hidden="true" />
            </div>
            <span className="sr-only">OTP Verify Form</span>
          </Link>
          <h1 className="mb-6 text-xl font-bold">
            We&apos;ve sent OTP to your phone.
          </h1>

          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="w-2/3 space-y-6"
          >
            <div className="space-y-2">
              <label
                htmlFor="otp-input"
                className="text-sm leading-none font-medium"
              >
                OTP - One-Time Password
              </label>

              <Controller
                control={form.control}
                name="otp"
                render={({ field }) => (
                  <InputOTP
                    id="otp-input"
                    maxLength={6}
                    pattern={REGEXP_ONLY_DIGITS}
                    value={field.value}
                    onChange={(value) => {
                      field.onChange(value);
                      if (actionData?.error) {
                        form.clearErrors("otp");
                      }
                    }}
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                    </InputOTPGroup>
                    <InputOTPSeparator />
                    <InputOTPGroup>
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                    </InputOTPGroup>
                    <InputOTPSeparator />
                    <InputOTPGroup>
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                )}
              />

              <p className="text-muted-foreground text-sm">
                Please enter the one-time password sent to your phone.
              </p>

              {form.formState.errors.otp && (
                <p className="text-xs text-red-500">
                  {form.formState.errors.otp.message}
                </p>
              )}
            </div>

            {actionData?.error && (
              <p className="text-xs text-red-400">{actionData.error}</p>
            )}

            <div className="grid gap-4">
              <Button
                type="submit"
                className="mt-2 w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Verify"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
