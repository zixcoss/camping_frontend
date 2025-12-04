import { Button } from "../ui/button";
import { LoaderCircle } from "lucide-react";

type Props = {
  text: string;
  isPending?: boolean;
};

const ButtonSubmit = ({ text, isPending }: Props) => {
  return (
    <Button
      className="capitalize mt-2 max-md:w-full cursor-pointer"
      type="submit"
      disabled={isPending}
    >
      {isPending ? (
        <>
          <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          <span>Please wait...</span>
        </>
      ) : (
        <p>{text}</p>
      )}
    </Button>
  );
};

export default ButtonSubmit;
