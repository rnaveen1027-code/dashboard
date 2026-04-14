/* import React from "react";
import ScrollContainer from "react-indiana-drag-scroll";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  CartesianGrid
  
} from "recharts";


function Chart({ chartMachine,title }) {
  const max = 3400
  const yMax = Math.ceil(max/ 1000) *1000

  return (
    
  <div className="card" style={{ padding: "10px" }}>
  <h4>{title}</h4>

   <div className="chart-scroll">

    <ScrollContainer>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={chartMachine} >
          <CartesianGrid stroke="#eee" />

          <XAxis dataKey="machine" />
          <YAxis domain={[0, yMax]} />

          <Bar
            dataKey="current"
            fill="#3b82f6"
            barSize={20}
          />
        </BarChart>
      </ResponsiveContainer>
      </ScrollContainer>
    </div>
  </div>
  );
}

export default Chart; 
 */