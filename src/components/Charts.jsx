import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const lineData = [
  { month: "Jan", wealth: 10 },
  { month: "Feb", wealth: 12 },
  { month: "Mar", wealth: 15 },
  { month: "Apr", wealth: 18 },
  { month: "May", wealth: 20 },
  { month: "Jun", wealth: 24 },
];

const pieData = [
  { name: "Investment", value: 45 },
  { name: "Savings", value: 20 },
  { name: "Insurance", value: 15 },
  { name: "Emergency", value: 20 },
];

const colors = [
  "#3B82F6",
  "#22C55E",
  "#F97316",
  "#A855F7",
];

export default function Charts() {
  return (
    <div className="grid md:grid-cols-2 gap-8 mt-16">

      <div className="bg-white rounded-3xl shadow-xl p-6">

        <h2 className="text-2xl font-bold mb-6">
          Wealth Growth
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={lineData}>
            <Tooltip />
            <Line
              type="monotone"
              dataKey="wealth"
              stroke="#2563eb"
              strokeWidth={4}
            />
          </LineChart>
        </ResponsiveContainer>

      </div>

      <div className="bg-white rounded-3xl shadow-xl p-6">

        <h2 className="text-2xl font-bold mb-6">
          Asset Distribution
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>

            <Pie
              data={pieData}
              dataKey="value"
              outerRadius={110}
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={colors[index]}
                />
              ))}
            </Pie>

            <Tooltip />

          </PieChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}