import useBookingStore from "@/store/booking-stroe";
import ButtonSubmit from "../form/ButtonSubmit";
import { SignInButton, useAuth } from "@clerk/clerk-react";
import { Button } from "../ui/button";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import type { InputsBooking } from "@/utils/InputType";
import { createBooking } from "@/api/booking";
import { useNavigate } from "react-router";

const BookingConfirm = () => {
  const range = useBookingStore((state) => state.range);
  const checkIn = range?.from;
  const checkOut = range?.to;
  const campingCode = useBookingStore((state) => state.campingCode);

  const { getToken, userId } = useAuth();

  const {
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = useForm<InputsBooking>();

  const navigate = useNavigate();

  if (!userId) {
    return (
      <div className="flex justify-center">
        <SignInButton
          mode="modal"
          forceRedirectUrl={`/user/camping/${campingCode}`}
        >
          <Button>SignIn to Confirm Booking</Button>
        </SignInButton>
      </div>
    );
  }

  useEffect(() => {
    if (campingCode) setValue("campingCode", campingCode);
    if (checkIn) setValue("checkIn", checkIn);
    if (checkOut) setValue("checkOut", checkOut);
  }, [range]);

  const hdlBooking = async (value: InputsBooking) => {
    const token = await getToken();
    try{
      const res = await createBooking(token, value);
      // console.log(res.data);
      const bookingId = res.data.data;
      navigate(`/user/checkout/${bookingId}`);
    }catch(err:any){
      console.log(err);
    }
  };

  return (
    <div className="flex justify-center">
      <form onSubmit={handleSubmit(hdlBooking)}>
        <ButtonSubmit text="Confirm" isPending={isSubmitting} />
      </form>
    </div>
  );
};

export default BookingConfirm;
