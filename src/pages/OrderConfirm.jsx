import React from "react";
import { LiaCheckCircleSolid } from "react-icons/lia";
import { Link, useLocation } from "react-router-dom";

const OrderConfirm = () => {

    const location = useLocation();
    const formData = location.state?.formData;

  return (
    <div className="container mx-auto md:px-8 pt-12">
      <div className="p-12 bg-[#202020] rounded-3xl shadow-2xl max-w-2xl mx-auto text-center mt-12 border border-green-700 text-white">
        <LiaCheckCircleSolid className="w-24 h-24 text-green-500 mx-auto mb-6 drop-shadow-lg " />
        <h2 className="text-4xl font-extrabold text-white mb-4">
          Order Confirmed!
        </h2>
        <p className="text-lg text-gray-300 mb-6">
          Your transaction is complete. A confirmation email has been sent to your account.
        </p>
        <div className="p-6 bg-green-900/30 border border-green-700 rounded-xl font-mono text-left inline-block text-green-300 text-sm">
          <p className="font-semibold text-lg mb-1">{formData?.name}</p>
          <p>{formData?.first_Name + ' ' + formData?.last_Name}</p>
          <p>
            {formData?.city}, {formData?.postalCode}
          </p>
        </div>
        <Link
          to={"/"}
          className="w-full py-3 bg-[#ff8600] text-white font-bold rounded-full cursor-pointer transition duration-300 flex items-center justify-center space-x-2 transform uppercase tracking-wider border-2 border-[#ff8600] hover:bg-transparent mt-5"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderConfirm;
