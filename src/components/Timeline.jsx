import { CheckCircle } from "lucide-react";

const milestones = [
  {
    year: "2026",
    title: "Emergency Fund",
    status: "Completed",
  },
  {
    year: "2027",
    title: "Buy Car",
    status: "70%",
  },
  {
    year: "2029",
    title: "Buy House",
    status: "45%",
  },
  {
    year: "2045",
    title: "Retirement",
    status: "Planning",
  },
];

export default function Timeline() {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 mt-16">

      <h2 className="text-3xl font-bold mb-10">
        Financial Milestones
      </h2>

      <div className="space-y-8">

        {milestones.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-6"
          >

            <div className="bg-green-500 rounded-full p-2">
              <CheckCircle className="text-white" size={22} />
            </div>

            <div>
              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>

              <p className="text-gray-500">
                {item.year}
              </p>
            </div>

            <div className="ml-auto">

              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
                {item.status}
              </span>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}