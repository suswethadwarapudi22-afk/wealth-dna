import Charts from "./Charts";
import NodeGraph from "./NodeGraph";
import Timeline from "./Timeline";
import SidePanel from "./SidePanel";

import {
  Wallet,
  PiggyBank,
  Landmark,
  ShieldCheck,
  CreditCard,
  Target,
} from "lucide-react";

const cards = [
  {
    title: "Net Worth",
    value: "₹18.4 L",
    color: "from-blue-500 to-blue-700",
    icon: <Wallet size={30} className="text-white" />,
  },
  {
    title: "Investments",
    value: "₹8.5 L",
    color: "from-green-500 to-emerald-600",
    icon: <Landmark size={30} className="text-white" />,
  },
  {
    title: "Savings",
    value: "₹4.2 L",
    color: "from-orange-500 to-yellow-500",
    icon: <PiggyBank size={30} className="text-white" />,
  },
  {
    title: "Emergency Fund",
    value: "₹2 L",
    color: "from-purple-500 to-pink-500",
    icon: <ShieldCheck size={30} className="text-white" />,
  },
  {
    title: "Loan",
    value: "₹3 L",
    color: "from-red-500 to-rose-500",
    icon: <CreditCard size={30} className="text-white" />,
  },
  {
    title: "Goals",
    value: "4 Active",
    color: "from-cyan-500 to-blue-500",
    icon: <Target size={30} className="text-white" />,
  },
];

function Dashboard() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-purple-100 overflow-hidden">

      {/* Background Blur */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-300 opacity-20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-300 opacity-20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-8 pt-28 pb-12">

        {/* Welcome */}
        <div className="mb-10">

          <h1 className="text-5xl font-bold text-slate-800">
            Financial Life Blueprint
          </h1>

          <p className="text-lg text-gray-600 mt-3">
            Visualize your complete financial journey—from savings and investments to achieving life goals such as buying a house, building an emergency fund, and planning for retirement.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">

            <div className="bg-white px-5 py-3 rounded-2xl shadow-lg">
              👋 Welcome Back
              <br />
              <span className="font-bold text-blue-600">
                Suswetha Dwarapudi
              </span>
            </div>

            <div className="bg-green-100 px-5 py-3 rounded-2xl shadow-lg">
              Financial Health
              <br />
              <span className="font-bold text-green-700">
                92%
              </span>
            </div>

            <div className="bg-blue-100 px-5 py-3 rounded-2xl shadow-lg">
              Goals Completed
              <br />
              <span className="font-bold text-blue-700">
                3 / 4
              </span>
            </div>

          </div>
        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {cards.map((card, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-xl p-6 hover:-translate-y-2 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >

              <div className="flex justify-between items-center">

                <div>

                  <h3 className="text-gray-500 text-lg">
                    {card.title}
                  </h3>

                  <h2 className="text-4xl font-bold mt-3">
                    {card.value}
                  </h2>

                </div>

                <div
                  className={`bg-gradient-to-r ${card.color} p-5 rounded-full shadow-lg`}
                >
                  {card.icon}
                </div>

              </div>

            </div>

          ))}

        </div>

        {/* Financial Relationship Graph */}

<section className="mt-16">

  <div className="text-center mb-8">

    <h2 className="text-4xl font-bold text-slate-800">
      Financial Relationship Graph
    </h2>

    <p className="text-gray-600 mt-3 text-lg max-w-3xl mx-auto">
      Explore how your savings, investments, insurance, loans, and life goals
      are connected to help you make smarter financial decisions.
    </p>

  </div>

  <div className="bg-white rounded-3xl shadow-2xl p-4">
    <NodeGraph />
  </div>

</section>

        {/* Charts */}

        <section className="mt-16">

          <Charts />

        </section>

        {/* Timeline */}

        <section className="mt-16">

          <Timeline />

        </section>

        {/* Side Panel */}

        <section className="mt-16">

          <SidePanel />

        </section>

        {/* AI Insight */}

<section className="mt-12">

  <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-8 text-white shadow-2xl">

    <h2 className="text-3xl font-bold mb-4">
      🤖 AI Financial Insight
    </h2>

    <p className="text-lg leading-8">
      Based on your current financial profile, increasing your monthly SIP by
      <span className="font-bold"> ₹5,000 </span>
      could help you achieve your
      <span className="font-bold"> House Goal nearly 8 months earlier</span>.
    </p>

    <div className="mt-6 flex flex-wrap gap-4">

      <div className="bg-white/20 px-5 py-3 rounded-xl">
        📈 Expected Growth <br />
        <span className="font-bold">+18%</span>
      </div>

      <div className="bg-white/20 px-5 py-3 rounded-xl">
        💰 Monthly SIP <br />
        <span className="font-bold">₹25,000</span>
      </div>

      <div className="bg-white/20 px-5 py-3 rounded-xl">
        🎯 Goal Achievement <br />
        <span className="font-bold">8 Months Earlier</span>
      </div>

    </div>

  </div>

</section>
              
<footer className="mt-20 border-t border-gray-300 pt-8 text-center">

  <h2 className="text-3xl font-bold text-blue-700">
    Wealth DNA
  </h2>

  <p className="text-gray-600 mt-3">
    An Interactive Financial Planning Dashboard
  </p>

  <p className="text-gray-500 mt-2">
    Developed by <span className="font-semibold">Suswetha Dwarapudi</span>
  </p>

  <p className="text-gray-500 mt-2">
    Built using React • Tailwind CSS • React Flow • Recharts • Framer Motion
  </p>

</footer>
        
      </div>

    </div>
  );
}

export default Dashboard;