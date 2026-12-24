import type { Metadata } from "next";
import { SignUp } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { AuthFormStatus } from "@/components/auth/AuthFormStatus";

export const metadata: Metadata = { title: "Create your account" };

export default async function SignUpPage() {
  const { userId } = await auth();
  if (userId) {
    redirect("/session");
  }

  return (
    <>
      <AuthFormStatus formName="sign-up form" heading="Create your free account" />
      <SignUp
        forceRedirectUrl="/session"
        signInUrl="/sign-in"
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "shadow-none",
          },
        }}
      />
    </>
  );
}
