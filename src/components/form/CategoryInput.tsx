import type { InputsCamping } from "@/utils/InputType";
import type { UseFormRegister, UseFormSetValue } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "../ui/label";
import { categories } from "@/utils/categories";

type Props = {
  label: keyof InputsCamping;
  register: UseFormRegister<InputsCamping>;
  setValue: UseFormSetValue<InputsCamping>;
};

const CategoryInput = ({ label, register, setValue }: Props) => {
  return (
    <div className="mb-2">
      <input {...register(label)} hidden />
      <Label className="capitalize">{label}</Label>
      <Select onValueChange={(value) => setValue(label, value)} required>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Please select a category" />
        </SelectTrigger>
        <SelectContent>
          {categories.map((category) => {
            return (
              <SelectItem key={category.label} value={category.label}>
                <span className="flex gap-2 items-center">
                  <category.icon />
                  <p className="capitalize">{category.label}</p>
                </span>
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
    </div>
  );
};

export default CategoryInput;
