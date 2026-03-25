"use client";

import * as React from "react";
import { LoginForm } from "@/components/login/LoginForm";
import { ForgotPasswordDialog } from "@/components/login/ForgotPasswordDialog";

export default function LoginPage() {
  const [forgotOpen, setForgotOpen] = React.useState(false);
  const [forgotEmail, setForgotEmail] = React.useState<string | undefined>(undefined);

  const openForgot = (email?: string) => {
    setForgotEmail(email);
    setForgotOpen(true);
  };

  return (
    <main className="min-h-[calc(100vh-0px)] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border bg-background p-8 shadow-sm">
        <div className="space-y-2 mb-8">
          <h1 className="text-2xl font-black tracking-tight">Sign in</h1>
          <p className="text-sm text-muted-foreground">
          </p>
        </div>

        <LoginForm onForgotPassword={openForgot} />

        <ForgotPasswordDialog
          open={forgotOpen}
          onOpenChange={setForgotOpen}
          defaultEmail={forgotEmail}
        />
      </div>
    </main>
  );
}
