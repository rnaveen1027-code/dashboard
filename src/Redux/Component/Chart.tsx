import React from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  CartesianGrid,
  Brush
} from "recharts";

function Chart({ chartMachine, title }) {
  const max = 3400;
  const yMax = Math.ceil(max / 1000) * 1000;

  return (
    <div className="card" style={{ padding: "10px" }}>
      <h4>{title}</h4>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={chartMachine}
          barCategoryGap="20%"
        >
          <CartesianGrid stroke="#eee" />

          <XAxis
            dataKey="machine"
            angle={-30}
            textAnchor="end"
          />

          <YAxis domain={[0, yMax]} />

          <Bar
            dataKey="current"
            fill="#3b82f6"
            maxBarSize={40}
          />

          <Brush
            dataKey="machine"
            height={30}
            stroke="#cbd5e1"
            travellerWidth={12}
            startIndex={0}
            endIndex={9}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Chart;