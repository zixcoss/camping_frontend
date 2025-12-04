import FormInput from "@/components/form/FormInput";
import TextAreaInput from "@/components/form/TextAreaInput";
import type { InputsCamping } from "@/utils/InputType";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { campingSchema } from "@/utils/schemas";
import ButtonSubmit from "@/components/form/ButtonSubmit";
import CategoryInput from "@/components/form/CategoryInput";
import MainMap from "@/components/map/MainMap";
import { createCamping } from "@/api/camping";
import { useAuth } from "@clerk/clerk-react";
import FormUploadImage from "@/components/form/FormUploadImage";
import { createAlert } from "@/utils/createAlert";

const Camping = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    reset,
  } = useForm<InputsCamping>({ resolver: zodResolver(campingSchema) });

  const { getToken, userId } = useAuth();

  const onSubmit = async (data: InputsCamping) => {
    const token = await getToken();
    console.log(data);
    createCamping(token, data)
      .then((res) => {
        console.log(res.data);
        reset();
        createAlert("success", "SUCCESS", res.data.message);
      })
      .catch((err) => {
        console.log(err);
        createAlert("error", "FAIL", err.message);
      });
  };

  return (
    <section>
      <h1 className="capitalize text-2xl font-semibold mb-4">create profile</h1>
      <div className="border p-8 rounded-md">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <FormInput<InputsCamping>
              register={register}
              label={"title"}
              type="text"
              errors={errors}
            />
            <FormInput<InputsCamping>
              register={register}
              label={"price"}
              type="number"
              errors={errors}
              defaultValue={1}
            />
            <TextAreaInput
              register={register}
              label={"description"}
              errors={errors}
            />
            <div className="flex flex-col gap-3">
              <CategoryInput
                label="category"
                register={register}
                setValue={setValue}
              />
              <FormUploadImage setValue={setValue} />
            </div>
          </div>
          <MainMap register={register} setValue={setValue} isScrollZoom={true} />
          <ButtonSubmit text="create camping" isPending={isSubmitting} />
        </form>
      </div>
    </section>
  );
};

export default Camping;
