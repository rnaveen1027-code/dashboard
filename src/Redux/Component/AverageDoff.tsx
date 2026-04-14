import React from "react";

function AvgDoffCard({ averageDoff }) {
  return (
    <div className="card-box">
      <div className="card-header">
        <span>
          <h6>Avg. Doff Time(MM:SS)</h6>
          <h3>{averageDoff.avgTime}</h3>
        </span>
        <span>
          <h6>No. of Doff:</h6> <h4>{averageDoff.count}</h4>{" "}
        </span>
      </div>

      <div className="card-footer">
        <span>Last Shift: {averageDoff.lastShiftTime}</span>
        <span>Last Count: {averageDoff.lastShiftCount}</span>
      </div>

      <div className="card-body">
        <div className="doff-low">
          <p>
            <i className="fa-solid fa-circle-arrow-up"></i>{" "}
            {averageDoff.lowest.machine} - {averageDoff.lowest.time}
          </p>
          <small>Lower Avg. Doff Min</small>
        </div>

        <div className="doff-high">
          <p>
            <i className="fa-solid fa-circle-arrow-down "></i>{" "}
            {averageDoff.highest.machine} - {averageDoff.highest.time}
          </p>
          <small>Higher Avg. Doff Min</small>
        </div>
      </div>
    </div>
  );
}

export default AvgDoffCard;
