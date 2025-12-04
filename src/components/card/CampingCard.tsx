import type { CampingResponse } from "@/utils/ResponseType";
import { motion } from "motion/react";
import { Link } from "react-router";
import FavoriteButton from "./FavoriteButton";

type Props = {
  camping: CampingResponse;
};

const DEFAULT_IMAGE = import.meta.env.VITE_DEFAULT_IMAGE as string;

if (!DEFAULT_IMAGE) {
  throw new Error("Missing default image");
}

const CampingCard = ({ camping }: Props) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.5,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: 0.3,
      }}
    >
      <article className="relative rounded-md hover:scale-105 hover:duration-200 hover:border-2">
        <Link to={`/user/camping/${camping.code}`}>
          <div className="h-[300px] rounded-md mb-2">
            <img
              src={camping.imageUrl || DEFAULT_IMAGE}
              className="w-full h-full object-cover rounded-md"
            />
          </div>
          <div className="p-4">
            <div>
              <h3 className="text-xl font-semibold">{camping.title}</h3>
            </div>
            <p className="text-gray-600 text-sm">
              {camping.description.substring(0, 50)} ดูเพิ่มเติม...
            </p>
            <div>
              <p className="font-semibold">฿THB {camping.price}</p>
            </div>
          </div>
        </Link>

        <div className="absolute top-4 right-4">
          <FavoriteButton campingCode={camping.code} isFavorite={camping.isFavorite}/>
        </div>
      </article>
    </motion.div>
  );
};

export default CampingCard;
