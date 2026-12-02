"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const Checkout = () => {
  const router = useRouter();

  const [orderData, setOrderData] = useState({
    type: "Full Category Package",
    title: "Build With Us — Complete Bundle",
    billingCycle: "One-Time Project",
    basePrice: 2800,
    items: [
      {
        id: "b1",
        name: "Custom Software",
        category: "Build With Us",
        price: 0,
      },
      {
        id: "b2",
        name: "Mobile App Development",
        category: "Build With Us",
        price: 0,
      },
      {
        id: "b3",
        name: "Web Design & Development",
        category: "Build With Us",
        price: 0,
      },
      {
        id: "b4",
        name: "MVPs & Product Design",
        category: "Build With Us",
        price: 0,
      },
    ],
  });

  useEffect(() => {
    const savedOrder = sessionStorage.getItem("checkoutOrder");
    if (savedOrder) {
      setOrderData(JSON.parse(savedOrder));
    }
  }, []);

  const extraAddOns = [
    {
      id: "ex-1",
      name: "Priority 24/7 Dedicated Slack & Engineering Support",
      price: 450,
    },
    {
      id: "ex-2",
      name: "Cybersecurity & Penetration Testing Audit",
      price: 600,
    },
    { id: "ex-3", name: "Generative AI Chatbot Integration", price: 750 },
    {
      id: "ex-4",
      name: "Technical SEO & Analytics Dashboard Setup",
      price: 400,
    },
  ];

  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [promoCode, setPromoCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [promoMessage, setPromoMessage] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isOrderComplete, setIsOrderComplete] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    projectBrief: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const handleAddOnToggle = (addon) => {
    setSelectedAddOns((prev) =>
      prev.some((item) => item.id === addon.id)
        ? prev.filter((item) => item.id !== addon.id)
        : [...prev, addon],
    );
  };

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === "SAVE10") {
      setDiscountRate(0.1);
      setPromoMessage("10% promo discount applied!");
    } else if (promoCode.trim().toUpperCase() === "WELCOME15") {
      setDiscountRate(0.15);
      setPromoMessage("15% welcome discount applied!");
    } else {
      setDiscountRate(0);
      setPromoMessage("Invalid code. Try SAVE10 or WELCOME15");
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addOnsTotal = selectedAddOns.reduce((sum, item) => sum + item.price, 0);
  const subtotal = orderData.basePrice + addOnsTotal;
  const discountAmount = subtotal * discountRate;
  const taxAmount = (subtotal - discountAmount) * 0.05;
  const grandTotal = subtotal - discountAmount + taxAmount;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    sessionStorage.removeItem("checkoutOrder");
    setIsOrderComplete(true);
  };

  if (isOrderComplete) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-lg border border-slate-200 p-8 text-center">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Order Successfully Placed!
          </h2>
          <p className="text-slate-600 mt-2 text-sm">
            Thank you,{" "}
            <span className="font-bold text-slate-800">
              {formData.fullName}
            </span>
            . Our engineering & strategy team has received your order for{" "}
            <span className="font-bold text-blue-600">{orderData.title}</span>.
          </p>

          <div className="mt-6 bg-slate-50 p-5 rounded-xl text-left text-sm space-y-2.5 border border-slate-200">
            <div className="flex justify-between">
              <span className="text-slate-500">Order Reference:</span>
              <span className="font-mono font-bold text-slate-900">
                #ORD-{Math.floor(100000 + Math.random() * 900000)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Billing Type:</span>
              <span className="font-medium text-slate-800">
                {orderData.billingCycle}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Total Amount Paid:</span>
              <span className="font-extrabold text-blue-600">
                ${grandTotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Confirmation Sent To:</span>
              <span className="font-medium text-slate-800">
                {formData.email}
              </span>
            </div>
          </div>

          <button
            onClick={() => router.push("/pricing")}
            className="mt-7 w-full bg-slate-900 text-white py-3.5 rounded-xl font-bold text-sm hover:bg-slate-800 transition cursor-pointer"
          >
            Return to Pricing Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => router.push("/pricing")}
            className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
          >
            &larr; Change Package or Services
          </button>
          <span className="text-xs font-semibold text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
            Secure SSL Encrypted Checkout
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-1">
                Optional Power-Ups & Add-ons
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Enhance your selected plan with additional security, AI, or
                priority support.
              </p>
              <div className="space-y-3">
                {extraAddOns.map((addon) => {
                  const isChecked = selectedAddOns.some(
                    (item) => item.id === addon.id,
                  );
                  return (
                    <label
                      key={addon.id}
                      className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                        isChecked
                          ? "border-blue-600 bg-blue-50/50"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleAddOnToggle(addon)}
                          className="h-4 w-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                        />
                        <span className="ml-3 text-sm font-medium text-slate-800">
                          {addon.name}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-slate-900 shrink-0 ml-2">
                        +${addon.price}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <form
              id="checkout-form"
              onSubmit={handlePlaceOrder}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Client & Project Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Alex Morgan"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="NextGen Corp"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Brief Project Notes (Optional)
                    </label>
                    <textarea
                      name="projectBrief"
                      rows="3"
                      value={formData.projectBrief}
                      onChange={handleInputChange}
                      placeholder="Tell us briefly about your goals, timeline, or existing tech stack..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Payment Details
                </h3>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`py-2.5 px-4 rounded-xl border text-sm font-semibold transition cursor-pointer ${
                      paymentMethod === "card"
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    Credit / Debit Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("bank")}
                    className={`py-2.5 px-4 rounded-xl border text-sm font-semibold transition cursor-pointer ${
                      paymentMethod === "bank"
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    Wire / Invoice
                  </button>
                </div>

                {paymentMethod === "card" ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Card Number *
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        required
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        placeholder="4532 •••• •••• 8890"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Expiry Date *
                        </label>
                        <input
                          type="text"
                          name="expiry"
                          required
                          value={formData.expiry}
                          onChange={handleInputChange}
                          placeholder="MM/YY"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          CVC *
                        </label>
                        <input
                          type="text"
                          name="cvc"
                          required
                          value={formData.cvc}
                          onChange={handleInputChange}
                          placeholder="123"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-sm text-slate-600">
                    An official invoice with ACH / Wire transfer details will be
                    generated immediately after confirming your order.
                  </div>
                )}
              </div>
            </form>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-8">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900">
                  Order Summary
                </h3>
                <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md">
                  {orderData.billingCycle}
                </span>
              </div>

              <div className="py-4 border-b border-slate-100">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <span className="text-xs font-semibold text-slate-400 uppercase">
                      {orderData.type}
                    </span>
                    <h4 className="font-bold text-slate-900 text-base">
                      {orderData.title}
                    </h4>
                  </div>
                  <span className="font-extrabold text-slate-900 text-lg">
                    ${orderData.basePrice.toLocaleString()}
                  </span>
                </div>

                {orderData.items && orderData.items.length > 0 && (
                  <div className="mt-4 bg-slate-50 p-3.5 rounded-xl border border-slate-100 space-y-2">
                    <span className="text-xs font-bold text-slate-500 uppercase block">
                      Included Deliverables:
                    </span>
                    {orderData.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between text-xs text-slate-700"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                          {item.name}
                        </span>
                        {item.price > 0 && (
                          <span className="font-semibold text-slate-900">
                            ${item.price}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {selectedAddOns.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-dashed border-slate-200 space-y-2">
                    <span className="text-xs font-bold text-slate-500 uppercase block">
                      Selected Power-Ups:
                    </span>
                    {selectedAddOns.map((addon) => (
                      <div
                        key={addon.id}
                        className="flex justify-between text-xs text-slate-700"
                      >
                        <span>{addon.name}</span>
                        <span className="font-bold text-slate-900">
                          +${addon.price}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="py-4 border-b border-slate-100">
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Have a Promo Code?
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="SAVE10 or WELCOME15"
                    className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-4 py-2 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-slate-800 transition cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoMessage && (
                  <p
                    className={`mt-1.5 text-xs font-semibold ${
                      discountRate > 0 ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {promoMessage}
                  </p>
                )}
              </div>

              <div className="py-4 space-y-2.5 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-medium">
                    ${subtotal.toLocaleString()}
                  </span>
                </div>
                {discountRate > 0 && (
                  <div className="flex justify-between text-green-600 font-semibold">
                    <span>Promo Discount ({discountRate * 100}%)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>Tax / VAT (5%)</span>
                  <span>${taxAmount.toFixed(2)}</span>
                </div>
                <div className="pt-3 border-t border-slate-200 flex justify-between items-center">
                  <span className="text-base font-extrabold text-slate-900">
                    Total Payable
                  </span>
                  <span className="text-2xl font-extrabold text-blue-600">
                    ${grandTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                form="checkout-form"
                className="mt-3 w-full bg-blue-600 text-white py-3.5 px-6 rounded-xl font-bold text-sm hover:bg-blue-700 shadow-md transition cursor-pointer"
              >
                Confirm & Pay ${grandTotal.toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
