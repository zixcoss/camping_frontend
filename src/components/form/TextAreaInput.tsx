import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { Label } from "../ui/label";
import type { InputsCamping } from "@/utils/InputType";
import { Textarea } from "../ui/textarea";

type Props = {
  register: UseFormRegister<InputsCamping>;
  label: keyof InputsCamping;
  placeholder?: string;
  errors: FieldErrors<InputsCamping>;
};

const TextAreaInput = ({ register, label, placeholder, errors }: Props) => {
  return (
    <div className="mb-2">
      <Label htmlFor={label} className="capitalize">
        {label}
      </Label>
      <Textarea
        {...register(label)}
        placeholder={placeholder || label + "..."}
        rows={5}
        className={`${errors[label] && "border-red-500"}`}
      />
      {errors[label] && (
        <p className="text-sm text-red-500 mt-1">
          {errors[label]?.message?.toString()}
        </p>
      )}
    </div>
  );
};

export default TextAreaInput;
