import type { Metadata } from "next";
import AuthCard from "@/components/AuthCard";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Log In — RichSon Plugins",
  description:
    "Log in to access your licenses, downloads, and member portal on RichSon Plugins.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <AuthCard>
      <LoginForm />
    </AuthCard>
  );
}