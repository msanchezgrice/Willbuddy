import type { Metadata } from "next";
import { SignIn } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { AuthFormStatus } from "@/components/auth/AuthFormStatus";

export const metadata: Metadata = { title: "Sign in" };

export default async function SignInPage() {
  const { userId } = await auth();
  if (userId) {
    redirect("/session");
  }

  return (
    <>
      <AuthFormStatus formName="sign-in form" heading="Sign in to your plan" />
      <SignIn
        forceRedirectUrl="/session"
        signUpUrl="/onboarding"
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
