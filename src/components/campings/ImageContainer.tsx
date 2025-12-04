type Props = {
  image: string | undefined;
  name: string | undefined;
};

const DEFAULT_IMAGE = import.meta.env.VITE_DEFAULT_IMAGE as string;

if (!DEFAULT_IMAGE) {
  throw new Error("Missing default image");
}

const ImageContainer = ({ image, name }: Props) => {
  return (
    <section className="h-[300px] md:h-[500px] mt-2">
      <img
        className="w-full h-full object-cover rounded-md"
        src={image || DEFAULT_IMAGE}
        alt={name}
      />
    </section>
  );
};

export default ImageContainer;
