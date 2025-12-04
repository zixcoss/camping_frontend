import { SignInButton } from "@clerk/clerk-react";
import { Heart, LoaderCircle } from "lucide-react";

type CardSubmitButtonProps = {
  isPending: boolean;
  isFavorite: boolean;
};

export const CardSubmitButton = ({
  isPending,
  isFavorite,
}: CardSubmitButtonProps) => {
  return (
    <button className="cursor-pointer">
      {isPending ? (
        <LoaderCircle className="animate-spin" size={28} color="#ff4747" />
      ) : isFavorite ? (
        <Heart
          className="hover:scale-110 hover:duration-200"
          size={28}
          fill="red"
          stroke="#ff4747"
        />
      ) : (
        <Heart
          className="hover:scale-110 hover:duration-200"
          size={28}
          fill="white"
          stroke="#ff4747"
        />
      )}
    </button>
  );
};

export const CardSignInButton = () => {
  return (
    <button className="cursor-pointer">
      <SignInButton mode="modal">
        <Heart
          className="hover:scale-110 hover:duration-200"
          size={28}
          fill="white"
          stroke="#ff4747"
        />
      </SignInButton>
    </button>
  );
};
