import { useState, type BaseSyntheticEvent } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { resizeFile } from "@/utils/resizeImage";
import { uploadImage } from "@/api/uploadFile";
import { useAuth } from "@clerk/clerk-react";
import type { UseFormSetValue } from "react-hook-form";
import type { InputsCamping } from "@/utils/InputType";
import { LoaderCircle } from "lucide-react";

type Props = {
  setValue: UseFormSetValue<InputsCamping>;
};

const FormUploadImage = ({ setValue }: Props) => {
  const { getToken, userId } = useAuth();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleOnChange = async (e: any) => {
    setIsLoading(true);
    const file = e.target.files[0];
    if (!file) return;
    try {
      const resizeImage = await resizeFile(file);
      const token = await getToken();
      const form = new FormData();
      if (!(resizeImage instanceof Blob)) return;
      form.append("file", resizeImage);
      const res = await uploadImage(token, form);
      console.log("response: ", res);
      console.log(res.data.data);
      setValue("image", res.data.data);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Label>Upload Image</Label>
      <div className="flex items-center gap-2">
        <Input type="file" onChange={handleOnChange} />
        {isLoading && <LoaderCircle className="animate-spin" />}
      </div>
    </div>
  );
};

export default FormUploadImage;
