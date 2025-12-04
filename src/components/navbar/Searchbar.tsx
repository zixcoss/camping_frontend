import type { ChangeEvent } from "react";
import { Input } from "../ui/input";
import { useSearchParams } from "react-router";
import { useDebouncedCallback } from "use-debounce";

const Searchbar = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const updateSearch = useDebouncedCallback((value: string) => {
    console.log(value);
    const params = new URLSearchParams(searchParams);
    if(value){
      params.set("search", value);
    }else{
      params.delete("search");
    }
    setSearchParams(params);
  }, 500);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    updateSearch(e.target.value);
  };

  return (
    <Input
      onChange={handleSearch}
      type="text"
      placeholder="Search..."
      className="max-w-xs"
    />
  );
};

export default Searchbar;
