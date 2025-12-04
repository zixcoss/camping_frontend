import ButtonSubmit from "@/components/form/ButtonSubmit";
import FormInput from "@/components/form/FormInput";
import type { InputsProfile } from "@/utils/InputType";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema } from "@/utils/schemas";

import { useAuth } from "@clerk/clerk-react";
import type { AxiosResponse } from "axios";
import { createProfile } from "@/api/Profile";


const Profile = () => {
  const { getToken } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InputsProfile>({
    resolver: zodResolver(profileSchema),
  });

  const onSubmit = async (data: InputsProfile) => {
    const token = await getToken();
    createProfile(token, data)
      .then((res: AxiosResponse) => {
        console.log("Profile created successfully:", res.data);
      })
      .catch((err: any) => {
        console.error("Error creating profile:", err);
      });
  };

  return (
    <section>
      <h1 className="capitalize text-2xl font-semibold mb-4">create camping</h1>
      <div className="border p-8 rounded-md">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <FormInput<InputsProfile>
              register={register}
              label={"firstName"}
              type="text"
              errors={errors}
              placeholder="Input your first name"
            />
            <FormInput<InputsProfile>
              register={register}
              label={"lastName"}
              type="text"
              errors={errors}
              placeholder="Input your last name"
            />
            {/* <FormInput
              register={register}
              label={"email"}
              type="email"
              errors={errors}
              placeholder="Input your email"
            />
            <FormInput
              register={register}
              label={"phone"}
              type="tel"
              errors={errors}
              placeholder="Input your phone number"
            /> */}
          </div>
          <ButtonSubmit text="create profile" isPending={isSubmitting} />
        </form>
      </div>
    </section>
  );
};

export default Profile;
