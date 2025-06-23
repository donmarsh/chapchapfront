import React, { useState } from "react";
import Image from "next/image";

const PaymentMethod = () => {
  const [payment, setPayment] = useState("mobile_money");
  return (
    <div className="bg-white shadow-1 rounded-[10px] mt-7.5">
      <div className="border-b border-gray-3 py-5 px-4 sm:px-8.5">
        <h3 className="font-medium text-xl text-dark">Payment Method</h3>
      </div>

      <div className="p-4 sm:p-8.5">
        <div className="flex flex-col gap-3">
          {/* Mobile Money Option */}
          <label
            htmlFor="mobile_money"
            className="flex cursor-pointer select-none items-center gap-4"
          >
            <div className="relative">
              <input
                type="checkbox"
                name="mobile_money"
                id="mobile_money"
                className="sr-only"
                checked={payment === "mobile_money"}
                onChange={() => setPayment("mobile_money")}
              />
              <div
                className={`flex h-4 w-4 items-center justify-center rounded-full ${
                  payment === "mobile_money"
                    ? "border-4 border-blue"
                    : "border border-gray-4"
                }`}
              ></div>
            </div>
            <div
              className={`rounded-md border-[0.5px] py-3.5 px-5 ease-out duration-200 hover:bg-gray-2 hover:border-transparent hover:shadow-none min-w-[240px] ${
                payment === "mobile_money"
                  ? "border-transparent bg-gray-2"
                  : " border-gray-4 shadow-1"
              }`}
            >
              <div className="flex items-center">
                <div className="pr-2.5">
                  <Image
                    src="/images/payment/mpesa.svg"
                    alt="Mobile Money"
                    width={32}
                    height={32}
                  />
                </div>
                <div className="border-l border-gray-4 pl-2.5">
                  <p>Mobile Money (M-Pesa, Airtel Money, etc.)</p>
                </div>
              </div>
            </div>
          </label>

          {/* Credit Card Option */}
          <label
            htmlFor="credit_card"
            className="flex cursor-pointer select-none items-center gap-4"
          >
            <div className="relative">
              <input
                type="checkbox"
                name="credit_card"
                id="credit_card"
                className="sr-only"
                checked={payment === "credit_card"}
                onChange={() => setPayment("credit_card")}
              />
              <div
                className={`flex h-4 w-4 items-center justify-center rounded-full ${
                  payment === "credit_card"
                    ? "border-4 border-blue"
                    : "border border-gray-4"
                }`}
              ></div>
            </div>
            <div
              className={`rounded-md border-[0.5px] py-3.5 px-5 ease-out duration-200 hover:bg-gray-2 hover:border-transparent hover:shadow-none min-w-[240px] ${
                payment === "credit_card"
                  ? "border-transparent bg-gray-2"
                  : " border-gray-4 shadow-1"
              }`}
            >
              <div className="flex items-center">
                <div className="pr-2.5">
                  <Image
                    src="/images/payment/visa.svg"
                    alt="Credit Card"
                    width={32}
                    height={32}
                  />
                </div>
                <div className="border-l border-gray-4 pl-2.5">
                  <p>Credit Card (Visa, MasterCard, etc.)</p>
                </div>
              </div>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethod;
