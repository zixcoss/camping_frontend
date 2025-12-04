import {
  get,
  type FieldErrors,
  type FieldPath,
  type UseFormRegister,
} from "react-hook-form";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import type { InputsCamping, InputsProfile } from "@/utils/InputType";

type Props<T extends InputsProfile | InputsCamping> = {
  register: UseFormRegister<T>;
  label: FieldPath<T>;
  type: string;
  placeholder?: string;
  errors: FieldErrors<T>;
  defaultValue?: number | string;
};

const FormInput = <T extends InputsProfile | InputsCamping>({
  register,
  label,
  type,
  placeholder,
  errors,
  defaultValue,
}: Props<T>) => {
  return (
    <div className="mb-2">
      <Label htmlFor={label as string} className="capitalize mb-1">
        {label as string}
      </Label>
      <Input
        {...(type.match("number")
          ? register(label, { valueAsNumber: true })
          : register(label))}
        type={type}
        placeholder={placeholder || label + "..."}
        className={`${get(errors, label) && "border-red-500"}`}
        defaultValue={defaultValue || ""}
      />
      {get(errors, label) && (
        <p className="text-sm text-red-500 mt-1">
          {get(errors, label)?.message?.toString()}
        </p>
      )}
    </div>
  );
};

export default FormInput;
