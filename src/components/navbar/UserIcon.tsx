import { useUser } from "@clerk/clerk-react";
import { CircleUserRound } from "lucide-react";

const UserIcon = () => {
  const { user } = useUser();

  if (user?.imageUrl) {
    return (
      <img
        src={user.imageUrl}
        alt="User Icon"
        className="w-6 h-6 rounded-full object-cover"
      />
    );
  }
  return <CircleUserRound />;
};

export default UserIcon;
