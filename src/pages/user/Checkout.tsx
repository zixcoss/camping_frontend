import { loadStripe } from "@stripe/stripe-js";
import {
  EmbeddedCheckoutProvider,
  EmbeddedCheckout,
} from "@stripe/react-stripe-js";
import { useAuth } from "@clerk/clerk-react";
import { checkOut } from "@/api/booking";
import { useParams } from "react-router";


const stripePromise = loadStripe(
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY as string
);

const Checkout = () => {

  const { getToken } = useAuth();
  const { code } = useParams();

  const fetchClientSecret = async () => {
    try {
      const token = await getToken();
      const res = await checkOut(token, code || null);
      return res.data.data;
    } catch (error: any) {
      console.log(error.message);
    }
  };

  const options = { fetchClientSecret };

  return (
    <div id="checkout">
      <EmbeddedCheckoutProvider stripe={stripePromise} options={options}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
};

export default Checkout;
