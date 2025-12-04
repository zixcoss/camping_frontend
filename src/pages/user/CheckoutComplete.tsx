import { checkOutStatus } from "@/api/booking";
import Loader from "@/components/Loader";
import { createAlert } from "@/utils/createAlert";
import { useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";

const CheckoutComplete = () => {
  const navigate = useNavigate();
  const { session } = useParams();
  const { getToken } = useAuth();
  const [status, setStatus] = useState<string>("");

  useEffect(() => {
    fetchCheckoutStatus();
  }, []);

  const fetchCheckoutStatus = async () => {
    const token = await getToken();
    try {
      const res = await checkOutStatus(token, session || null);
      setStatus(res.data.data);
      createAlert("success", "Success", res.data.message);
      navigate("/user/my-orders");
    } catch (err: any) {
      console.log(err.message);
    }
  };

  if (status === "open") {
    return <Navigate to="/" />;
  }

  return <Loader />;
};

export default CheckoutComplete;
