import { Handle, Position } from "@xyflow/react";

function FinanceNode({ data }) {
  return (
    <div className="flex flex-col items-center">

      <Handle type="target" position={Position.Top} />

      <div
        className="w-24 h-24 rounded-full flex items-center justify-center shadow-xl border-4"
        style={{
          background: data.bg,
          borderColor: data.border,
        }}
      >
        <div className="text-4xl">
          {data.icon}
        </div>
      </div>

      <h3
        className="mt-3 text-lg font-bold"
        style={{ color: data.border }}
      >
        {data.label}
      </h3>

      {data.subtitle && (
        <p className="text-gray-500 text-sm">
          {data.subtitle}
        </p>
      )}

      <Handle type="source" position={Position.Bottom} />

    </div>
  );
}

export default FinanceNode;