import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  MarkerType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

const nodes = [
  {
    id: "center",
    position: { x: 350, y: 250 },
    data: {
      label: "👤\nSuswetha\nDwarapudi",
    },
    style: {
      width: 170,
      height: 170,
      borderRadius: "50%",
      background: "linear-gradient(135deg,#6366F1,#8B5CF6)",
      color: "white",
      fontWeight: "bold",
      fontSize: "18px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      border: "5px solid white",
      boxShadow: "0 0 40px rgba(99,102,241,0.8), 0 15px 40px rgba(99,102,241,0.5)",
    },
  },

  {
    id: "saving",
    position: { x: 170, y: 120 },
    data: { label: "💰\nSavings\n₹4.2L" },
    style: circle("#DCFCE7", "#16A34A"),
  },

  {
    id: "invest",
    position: { x: 350, y: 50 },
    data: { label: "📈\nInvestments\n₹8.5L" },
    style: pill("#ECFDF5", "#10B981"),
  },

  {
    id: "mutual",
    position: { x: 540, y: 120 },
    data: { label: "📊\nMutual Funds\n₹3.1L" },
    style: circle("#DCFCE7", "#22C55E"),
  },

  {
    id: "insurance",
    position: { x: 20, y: 280 },
    data: { label: "🛡\nInsurance" },
    style: circle("#FEF3C7", "#F59E0B"),
  },

  {
    id: "loan",
    position: { x: 690, y: 280 },
    data: { label: "💳\nLoan" },
    style: circle("#FCE7F3", "#EC4899"),
  },

  {
    id: "car",
    position: { x: 180, y: 470 },
    data: { label: "🚗\nCar Goal" },
    style: circle("#DBEAFE", "#2563EB"),
  },

  {
    id: "house",
    position: { x: 520, y: 470 },
    data: { label: "🏠\nHouse Goal" },
    style: circle("#DBEAFE", "#2563EB"),
  },

  {
    id: "fund",
    position: { x: 350, y: 600 },
    data: { label: "🚨\nEmergency Fund\n₹2L" },
    style: circle("#FEE2E2", "#EF4444"),
  },

  {
    id: "retire",
    position: { x: 350, y: -70 },
    data: { label: "🎯\nRetirement" },
    style: diamond(),
  },
  {
  id: "score",
  position: { x: 620, y: 650 },
  data: { label: "⭐\nHealth Score\n92%" },
  style: circle("#FEF9C3", "#EAB308"),
},
];

const edges = [
  edge("center", "saving", "#16A34A"),
  edge("saving", "invest", "#16A34A"),
  edge("mutual", "invest", "#16A34A"),
  edge("center", "mutual", "#22C55E"),
  edge("invest", "retire", "#8B5CF6"),
  edge("center", "insurance", "#F59E0B"),
  edge("center", "loan", "#EC4899"),
  edge("center", "car", "#2563EB"),
  edge("center", "house", "#2563EB"),
  edge("car", "fund", "#3B82F6"),
  edge("house", "fund", "#3B82F6"),
  edge("center", "fund", "#8B5CF6"),
  edge("fund", "score", "#EAB308"),
];

function edge(source, target, color) {
  return {
    id: `${source}-${target}`,
    source,
    target,
    animated: true,
type: "smoothstep",
    style: {
  stroke: color,
  strokeWidth: 4,
},
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color,
    },
  };
}


function circle(bg, border) {
  return {
    width: 120,
    height: 120,
    borderRadius: "50%",
    background: `linear-gradient(135deg, ${bg}, white)`,
    border: `3px solid ${border}`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    fontWeight: "bold",
    whiteSpace: "pre-line",
    boxShadow: `
      0 12px 30px rgba(0,0,0,0.18),
      0 0 20px ${border}33
    `,
    backdropFilter: "blur(10px)",
    transition: "all 0.3s ease",
cursor: "pointer",
  };
}

function pill(bg, border) {
  return {
    width: 180,
    height: 80,
    borderRadius: "40px",
    background: `linear-gradient(135deg, ${bg}, white)`,
    border: `3px solid ${border}`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    fontWeight: "bold",
    whiteSpace: "pre-line",
    boxShadow: `
      0 12px 30px rgba(0,0,0,0.18),
      0 0 20px ${border}33
    `,
    backdropFilter: "blur(10px)",
  };
}


function diamond() {
  return {
    width: 120,
    height: 120,
    transform: "rotate(45deg)",
    border: "3px solid #9333EA",
    background: "#FAF5FF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    whiteSpace: "pre-line",
    fontWeight: "bold",
  };
}

export default function NodeGraph() {
  return (
    <div className="h-[850px] rounded-3xl bg-gradient-to-br from-white to-blue-50 shadow-2xl">
    <ReactFlow
  nodes={nodes}
  edges={edges}
  fitView
  defaultEdgeOptions={{
    type: "smoothstep",
    animated: true,
  }}
>  
        <Background
  variant="dots"
  gap={20}
  size={2}
  color="#cbd5e1"
/>
        <MiniMap
  zoomable
  pannable
  nodeColor="#6366F1"
  maskColor="rgba(99,102,241,0.1)"
/>
        <Controls />
        <div className="text-center py-5">
  <h2 className="text-3xl font-bold text-slate-800">
    Wealth DNA Relationship Map
  </h2>

  <p className="text-gray-500 mt-2">
    Interactive visualization of your financial ecosystem.
  </p>
</div>
      </ReactFlow>
    </div>
  );
}