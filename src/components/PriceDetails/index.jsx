import { useCart } from "../../context/cart-context";
import { getTotalCartAmount } from "../../utils/getTotalCartAmount";
import { useNavigate } from "react-router-dom";

export const PriceDetails = () => {
  const { cart } = useCart();
  const totalCartAmount = getTotalCartAmount(cart);
  const deliveryCharges = 49;
  const navigate = useNavigate();

  const loadScript = (src) => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const displayRazorpay = async () => {
    await loadScript("https://checkout.razorpay.com/v1/checkout.js");

    const options = {
      key: "rzp_test_TGTkPpiu5INA8o",
      amount: (totalCartAmount + deliveryCharges) * 100,
      currency: "INR",
      name: "Shop It",
      description: "Thankyou for shopping with us, Visit Again !!!",
      image: "/assets/Logo_ShopIt.png",
      handler: ({ payment_id }) => {
        navigate("/");
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  return (
    <div className="w-[400px] bg-[#fafafa] p-4 rounded-xl">
      <p className="text-3xl border-b p-2">Price Details</p>
      <div className="flex flex-col gap-5 border-b p-2">
        <div className="flex">
          <p>Price of ({cart.length}) items</p>
          <p className="ml-auto">Rs. {totalCartAmount}</p>
        </div>
        <div className="flex">
          <p>Delivery Charges</p>
          <p className="ml-auto">Rs. {deliveryCharges}</p>
        </div>
      </div>

      <div className="flex border-b p-2">
        <p>Total Charges</p>
        <p className="ml-auto">Rs. {totalCartAmount + deliveryCharges}</p>
      </div>
      <div className="p-2">
        <button
          onClick={displayRazorpay}
          className="flex-1 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-medium transition w-full"
        >
          <span class="material-symbols-outlined">package_2</span>
          PLACE ORDER
        </button>
      </div>
    </div>
  );
};
