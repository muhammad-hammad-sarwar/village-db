import AuthHeading from "../../_components/auth/auth-heading";
import SignInForm from "../../_components/auth/sign-in-form";

export default function SignInPage() {
  return (
    <>
      <AuthHeading
        eyebrow="Sign In"
        title="Good to"
        accent="see you."
        description="Enter your credentials to access your Village DB account."
      />
      <SignInForm />
    </>
  );
}