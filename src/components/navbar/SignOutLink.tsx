import { SignOutButton } from "@clerk/clerk-react";
import { toast } from "sonner";

const SignOutLink = () => {
  const handleSignOut = () => {
    // Perform sign-out logic here
    toast.success("Signed out successfully");
  };

  return (
    <SignOutButton>
      <button
        className="cursor-pointer"
        onClick={handleSignOut}
      >
        Logout
      </button>
    </SignOutButton>
  );
};

export default SignOutLink;
