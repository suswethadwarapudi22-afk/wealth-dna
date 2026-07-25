import { Wallet } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-xl">
            <Wallet className="text-white" />
          </div>

          <h1 className="text-3xl font-bold text-blue-700">
            Wealth DNA
          </h1>
        </div>

        <div className="flex gap-10 font-semibold text-gray-700">
          <a className="hover:text-blue-600">Dashboard</a>
          <a className="hover:text-blue-600">Goals</a>
          <a className="hover:text-blue-600">Investments</a>
          <a className="hover:text-blue-600">Insurance</a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;