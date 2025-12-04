import Loader from "@/components/Loader";
import { useAuth } from "@clerk/clerk-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

type Props = {
  el: ReactNode;
};

const ProtectRoute = ({ el }: Props) => {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return <Loader />;
  }
  if (!isSignedIn) {
    return (
      <div className="flex w-screen h-screen justify-center items-center">
        <h1>
          Access Denied!! Go to{" "}
          <Link to="/" className="text-blue-500 underline">
            Home
          </Link>
        </h1>
      </div>
    );
  }
  return el;
};

export default ProtectRoute;
