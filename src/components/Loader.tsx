import { LoaderCircle } from "lucide-react";

const Loader = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="p-1 max-h-fit min-h-fit rounded-md shadow">
        <LoaderCircle className="h-15 w-15 animate-spin text-gray-700" />
      </div>
    </div>
  );
};

export default Loader;
