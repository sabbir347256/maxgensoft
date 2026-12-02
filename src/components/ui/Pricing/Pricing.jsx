"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

const Pricing = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("All");
  const [billingCycle, setBillingCycle] = useState("project");
  const [customCart, setCustomCart] = useState([]);

  const serviceCategories = [
    {
      id: "build",
      category: "Build With Us",
      tagline: "End-to-end digital product & software engineering",
      packagePrice: billingCycle === "project" ? 2800 : 750,
      deliveryTime: "4 - 8 Weeks",
      popular: true,
      services: [
        {
          id: "b1",
          name: "Custom Software",
          price: billingCycle === "project" ? 1200 : 320,
          desc: "Tailored enterprise & business applications",
        },
        {
          id: "b2",
          name: "Mobile App Development",
          price: billingCycle === "project" ? 1000 : 280,
          desc: "iOS & Android native or cross-platform apps",
        },
        {
          id: "b3",
          name: "Web Design & Development",
          price: billingCycle === "project" ? 600 : 180,
          desc: "Responsive, high-converting modern websites",
        },
        {
          id: "b4",
          name: "MVPs & Product Design",
          price: billingCycle === "project" ? 700 : 200,
          desc: "Rapid prototyping, UI/UX & market-ready MVP",
        },
      ],
    },
    {
      id: "integrate",
      category: "Integrate & Automate",
      tagline: "Connect your tools and eliminate manual workflows",
      packagePrice: billingCycle === "project" ? 2400 : 650,
      deliveryTime: "3 - 6 Weeks",
      popular: false,
      services: [
        {
          id: "i1",
          name: "System Integration",
          price: billingCycle === "project" ? 750 : 210,
          desc: "Seamless API, ERP, and CRM synchronization",
        },
        {
          id: "i2",
          name: "Workflow Automation",
          price: billingCycle === "project" ? 600 : 170,
          desc: "Automated business pipelines & task triggers",
        },
        {
          id: "i3",
          name: "Data & Analytics",
          price: billingCycle === "project" ? 800 : 230,
          desc: "BI dashboards, data warehousing & reporting",
        },
        {
          id: "i4",
          name: "IoT Solutions",
          price: billingCycle === "project" ? 950 : 270,
          desc: "Smart device connectivity & real-time telemetry",
        },
      ],
    },
    {
      id: "ai",
      category: "Power with AI",
      tagline: "Next-generation intelligence built into your operations",
      packagePrice: billingCycle === "project" ? 3500 : 950,
      deliveryTime: "4 - 8 Weeks",
      popular: true,
      services: [
        {
          id: "a1",
          name: "AI & Machine Learning",
          price: billingCycle === "project" ? 1300 : 350,
          desc: "Custom predictive models & neural networks",
        },
        {
          id: "a2",
          name: "Generative AI",
          price: billingCycle === "project" ? 1100 : 300,
          desc: "LLM fine-tuning, RAG pipelines & content engines",
        },
        {
          id: "a3",
          name: "Virtual Assistants",
          price: billingCycle === "project" ? 750 : 210,
          desc: "24/7 intelligent customer & internal AI agents",
        },
        {
          id: "a4",
          name: "Predictive Engines",
          price: billingCycle === "project" ? 950 : 260,
          desc: "Demand forecasting & customer behavior analytics",
        },
      ],
    },
    {
      id: "cloud",
      category: "Cloud Engineering",
      tagline: "Scalable, resilient, and high-availability infrastructure",
      packagePrice: billingCycle === "project" ? 2600 : 720,
      deliveryTime: "2 - 5 Weeks",
      popular: false,
      services: [
        {
          id: "c1",
          name: "Cloud-Native Applications",
          price: billingCycle === "project" ? 950 : 260,
          desc: "Microservices & serverless architecture",
        },
        {
          id: "c2",
          name: "DevOps & CI/CD",
          price: billingCycle === "project" ? 700 : 190,
          desc: "Automated deployments, Docker & Kubernetes",
        },
        {
          id: "c3",
          name: "Cloud Migration",
          price: billingCycle === "project" ? 800 : 220,
          desc: "Zero-downtime transition to AWS, GCP, or Azure",
        },
        {
          id: "c4",
          name: "Multi-Cloud Setup",
          price: billingCycle === "project" ? 850 : 240,
          desc: "Hybrid & redundant multi-provider cloud setup",
        },
      ],
    },
    {
      id: "security",
      category: "Stay Secure & Supported",
      tagline: "Enterprise-grade protection and continuous maintenance",
      packagePrice: billingCycle === "project" ? 2200 : 600,
      deliveryTime: "1 - 4 Weeks",
      popular: false,
      services: [
        {
          id: "s1",
          name: "Cybersecurity",
          price: billingCycle === "project" ? 800 : 220,
          desc: "Threat detection, penetration testing & compliance",
        },
        {
          id: "s2",
          name: "System Monitoring",
          price: billingCycle === "project" ? 500 : 140,
          desc: "24/7 uptime tracking, alerts & log management",
        },
        {
          id: "s3",
          name: "Legacy Upgrades",
          price: billingCycle === "project" ? 750 : 210,
          desc: "Modernizing outdated codebases & databases",
        },
        {
          id: "s4",
          name: "Cloud & App Security",
          price: billingCycle === "project" ? 650 : 180,
          desc: "IAM policies, encryption & vulnerability patching",
        },
      ],
    },
    {
      id: "brand",
      category: "Grow Your Brand",
      tagline: "Strategic positioning, visibility, and customer acquisition",
      packagePrice: billingCycle === "project" ? 1900 : 520,
      deliveryTime: "2 - 4 Weeks",
      popular: false,
      services: [
        {
          id: "g1",
          name: "Web & Search Experience",
          price: billingCycle === "project" ? 550 : 150,
          desc: "Technical SEO, Core Web Vitals & UX optimization",
        },
        {
          id: "g2",
          name: "Creative & Visuals",
          price: billingCycle === "project" ? 500 : 140,
          desc: "UI kits, brand identity, motion & graphic design",
        },
        {
          id: "g3",
          name: "Media Buying & Campaigns",
          price: billingCycle === "project" ? 650 : 180,
          desc: "ROI-focused paid ads across search & social",
        },
        {
          id: "g4",
          name: "Brand Strategy",
          price: billingCycle === "project" ? 600 : 170,
          desc: "Market positioning, messaging & growth roadmap",
        },
      ],
    },
  ];

  const categoriesList = [
    "All",
    ...serviceCategories.map((item) => item.category),
  ];

  const filteredCategories =
    activeTab === "All"
      ? serviceCategories
      : serviceCategories.filter((item) => item.category === activeTab);

  const toggleCustomService = (service, categoryName) => {
    setCustomCart((prev) => {
      const exists = prev.some((item) => item.id === service.id);
      if (exists) {
        return prev.filter((item) => item.id !== service.id);
      }
      return [...prev, { ...service, category: categoryName }];
    });
  };

  const handleSelectFullPackage = (cat) => {
    const orderData = {
      type: "Full Category Package",
      title: `${cat.category} — Complete Bundle`,
      billingCycle:
        billingCycle === "project" ? "One-Time Project" : "Monthly Retainer",
      basePrice: cat.packagePrice,
      items: cat.services.map((s) => ({
        id: s.id,
        name: s.name,
        category: cat.category,
        price: 0,
      })),
    };
    sessionStorage.setItem("checkoutOrder", JSON.stringify(orderData));
    router.push("/checkout");
  };

  const handleProceedCustomOrder = () => {
    const totalCustomPrice = customCart.reduce(
      (sum, item) => sum + item.price,
      0,
    );
    const orderData = {
      type: "Custom Service Bundle",
      title: `Custom Plan (${customCart.length} Selected Services)`,
      billingCycle:
        billingCycle === "project" ? "One-Time Project" : "Monthly Retainer",
      basePrice: totalCustomPrice,
      items: customCart,
    };
    sessionStorage.setItem("checkoutOrder", JSON.stringify(orderData));
    router.push("/checkout");
  };

  const customTotal = customCart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-slate-50 py-14 px-4 sm:px-6 lg:px-8 pb-32 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
            Transparent Service Pricing
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Solutions Tailored to Your Growth
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Select a complete category bundle to save up to 20%, or pick
            individual services below to build your own custom package.
          </p>

          <div className="mt-8 inline-flex items-center p-1.5 bg-slate-200/80 rounded-xl">
            <button
              onClick={() => {
                setBillingCycle("project");
                setCustomCart([]);
              }}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                billingCycle === "project"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              One-Time Project
            </button>
            <button
              onClick={() => {
                setBillingCycle("retainer");
                setCustomCart([]);
              }}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                billingCycle === "retainer"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Monthly Retainer
            </button>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categoriesList.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === tab
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCategories.map((cat) => (
            <div
              key={cat.id}
              className={`relative flex flex-col justify-between bg-white rounded-2xl p-7 transition-all ${
                cat.popular
                  ? "border-2 border-blue-600 shadow-lg"
                  : "border border-slate-200 shadow-sm hover:shadow-md"
              }`}
            >
              {cat.popular && (
                <span className="absolute -top-3.5 right-6 bg-blue-600 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
                  Popular Suite
                </span>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h2 className="text-xl font-bold text-slate-900">
                    {cat.category}
                  </h2>
                </div>
                <p className="text-sm text-slate-500 min-h-[40px]">
                  {cat.tagline}
                </p>

                <div className="mt-5 p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-xs font-semibold text-slate-500 uppercase block">
                        Full Suite Bundle
                      </span>
                      <div className="flex items-baseline mt-1">
                        <span className="text-3xl font-extrabold text-slate-900">
                          ${cat.packagePrice.toLocaleString()}
                        </span>
                        <span className="ml-1.5 text-xs font-medium text-slate-500">
                          {billingCycle === "project" ? "/project" : "/month"}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-md">
                      {cat.deliveryTime}
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Included Services (Or Pick Individually)
                    </span>
                  </div>

                  <div className="space-y-3">
                    {cat.services.map((service) => {
                      const isSelected = customCart.some(
                        (item) => item.id === service.id,
                      );
                      return (
                        <div
                          key={service.id}
                          onClick={() =>
                            toggleCustomService(service, cat.category)
                          }
                          className={`p-3 rounded-xl border transition-all cursor-pointer ${
                            isSelected
                              ? "border-blue-600 bg-blue-50/60"
                              : "border-slate-100 bg-slate-50/50 hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2.5">
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => {}}
                                className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                              />
                              <div>
                                <p className="text-sm font-bold text-slate-800">
                                  {service.name}
                                </p>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  {service.desc}
                                </p>
                              </div>
                            </div>
                            <span className="text-xs font-bold text-slate-900 bg-white px-2 py-1 rounded-md border border-slate-200 shrink-0">
                              ${service.price}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-4 border-t border-slate-100">
                <button
                  onClick={() => handleSelectFullPackage(cat)}
                  className={`w-full py-3.5 px-5 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                    cat.popular
                      ? "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  Order Complete {cat.category} Suite
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {customCart.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 bg-slate-900 text-white border-t border-slate-800 shadow-2xl z-50 px-4 py-4">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="bg-blue-600 text-white text-xs font-extrabold px-3 py-1.5 rounded-lg">
                {customCart.length}{" "}
                {customCart.length === 1 ? "Service" : "Services"} Selected
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-200">
                  Custom Package Estimated Total:{" "}
                  <span className="text-xl font-extrabold text-white ml-1">
                    ${customTotal.toLocaleString()}
                  </span>
                  <span className="text-xs text-slate-400 ml-1">
                    ({billingCycle === "project" ? "One-Time" : "Monthly"})
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => setCustomCart([])}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 transition cursor-pointer"
              >
                Clear Selection
              </button>
              <button
                onClick={handleProceedCustomOrder}
                className="flex-1 sm:flex-initial bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition shadow-lg cursor-pointer"
              >
                Proceed to Checkout &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Pricing;
