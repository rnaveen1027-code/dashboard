import React from "react";

function UpcomingCard({ machines }) {
  return (
    <div className="card-box upcoming-card">
      <div className="card-header">
        <h6>Upcoming Doffs</h6>
      </div>

      <div className="card-machines">
        {machines.map((item, index) => {
          const progress = item.target ? (item.current / item.target) * 100 : 0;

          return (
            <div key={index} className="machine-row mb-3">
              <div className="d-flex justify-content-between">
                <span>
                  <b>{item.machine}</b>
                </span>
                
                <span>
                  <small>ETC: </small>
                  <strong>{item.etc}</strong>
                </span>
              </div>

              <div className="progress mt-1" style={{ height: "5px" }}>
                <div
                  className="progress-bar bg-primary"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

              <div className="d-flex justify-content-between small mt-1">
                <span>
                  Current|Set: {item.current} | {item.target}
                </span>
                <span>Doff In: {item.doffIn}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default UpcomingCard;
