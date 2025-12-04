import { Link } from "react-router";
import { Button } from "../ui/button";

const EmptyList = () => {
  return (
    <div className="mt-8 flex flex-col items-center justify-center gap-5">
      <h1 className="text-2xl font-semibold">No result found</h1>
      <Button variant="outline" size="sm">
        <Link to="/">Clear filter</Link>
      </Button>
    </div>
  );
};

export default EmptyList;
