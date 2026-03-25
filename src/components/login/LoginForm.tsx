"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/useAuthStore";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { loginSchema, type LoginFormValues } from "@/validation/auth";
import { mockLogin } from "@/services/auth";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { LoginFormProps } from "@/types/LoginForm";

export function LoginForm({ onForgotPassword }: LoginFormProps) {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);

  const emailInputRef = React.useRef<HTMLInputElement | null>(null);
  const passwordInputRef = React.useRef<HTMLInputElement | null>(null);

  const [isPasswordVisible, setIsPasswordVisible] = React.useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onSubmit",
  });

  React.useEffect(() => {
    emailInputRef.current?.focus();
  }, []);

  const togglePasswordVisibility = () => {
    const next = !isPasswordVisible;
    setIsPasswordVisible(next);

    const input = passwordInputRef.current;
    if (input) input.type = next ? "text" : "password";
  };

  const onSubmit = async (values: LoginFormValues) => {
    try {
      const user = await mockLogin(values);

      login(user);
      toast.success("Login successful.");
      router.replace("/home");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : typeof err === "string"
            ? err
            : "UNKNOWN_ERROR";

      if (message === "INVALID_CREDENTIALS") {
        toast.error("Invalid credentials. Please check your email and password.");
        return;
      }

      toast.error(`Something went wrong. (${message})`);
    }
  };

  const { isSubmitting } = form.formState;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Corporate Email</FormLabel>
              <FormControl>
                <Input
                  placeholder="name@neonapps.com"
                  autoComplete="email"
                  disabled={isSubmitting}
                  {...field}
                  ref={(el) => {
                    field.ref(el);
                    emailInputRef.current = el;
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center justify-between">
                <FormLabel>Password</FormLabel>

                <button
                  type="button"
                  className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
                  onClick={() =>
                    onForgotPassword(form.getValues("email") || undefined)
                  }
                  disabled={isSubmitting}
                >
                  Forgot password?
                </button>
              </div>

              <FormControl>
                <div className="relative">
                  <Input
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    disabled={isSubmitting}
                    type={isPasswordVisible ? "text" : "password"}
                    {...field}
                    ref={(el) => {
                      field.ref(el);
                      passwordInputRef.current = el;
                    }}
                    className="pr-10"
                  />

                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    disabled={isSubmitting}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground hover:text-foreground"
                    aria-label={isPasswordVisible ? "Hide password" : "Show password"}
                  >
                    {isPasswordVisible ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <Button className="w-full" type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="ml-2">Signing in...</span>
            </>
          ) : (
            "Sign in"
          )}
        </Button>
      </form>
    </Form>
  );
}
