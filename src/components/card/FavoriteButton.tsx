import useCampingStore from "@/store/camping-store";
import { CardSignInButton, CardSubmitButton } from "./CardButtons";
import { useForm } from "react-hook-form";
import { useAuth } from "@clerk/clerk-react";
import { createNotify } from "@/utils/createAlert";

type Props = {
  campingCode: string;
  isFavorite: boolean;
};

const FavoriteButton = ({ campingCode, isFavorite }: Props) => {
  const { getToken, isSignedIn } = useAuth();

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  const actionAddOrRemoveFavorite = useCampingStore(
    (state) => state.actionAddOrRemoveFavorite
  );

  const handleFavoriteSubmit = async () => {
    const token = await getToken();
    const res = await actionAddOrRemoveFavorite(token, {
      campingCode,
      isFavorite,
    });
    console.log(res);
    res?.success
      ? createNotify(true, res.message)
      : createNotify(false, res?.message || "เกิดข้อผิดพลาด");
  };

  if(!isSignedIn){
    return <CardSignInButton />;
  }

  return (
    <form onSubmit={handleSubmit(handleFavoriteSubmit)}>
      <CardSubmitButton isPending={isSubmitting} isFavorite={isFavorite} />
    </form>
  );
};

export default FavoriteButton;
