import AuthHeading from "../../_components/auth/auth-heading";
import SignUpForm from "../../_components/auth/sign-up-form";

export default function SignUpPage() {
  return (
    <>
      <AuthHeading
        eyebrow="Create Account"
        title="Join"
        accent="Village DB."
        description="Set up your account in just a moment. We'll use your details to keep your orders and favorites organized."
      />
      <SignUpForm />
    </>
  );
}
