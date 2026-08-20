import type { Metadata } from "next";
import AuthCard from "@/components/AuthCard";
import RegisterForm from "@/components/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account — RichSon Plugins",
  description:
    "Create a RichSon Plugins account to manage your licenses, downloads, and member portal.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <AuthCard>
      <RegisterForm />
    </AuthCard>
  );
}