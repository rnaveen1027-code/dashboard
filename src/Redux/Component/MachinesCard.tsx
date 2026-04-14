import React from "react";

function MachinesCard({ title, value, unit, lastShift, machineLoss }) {
  return (
    <div className="card-box">
      <div className="card-header">
        <h6>{title}</h6>
        <span className="icon">
          <i className="fa-regular fa-share-from-square"></i>
        </span>
      </div>

      <div className="card-value">
        <h2>
          {value}
          {unit}
        </h2>
        {lastShift && (
          <p className="last-shift">
            Last Shift: <strong>{lastShift}</strong>
          </p>
        )}
      </div>

      {machineLoss?.length > 0 && (
        <>
          <h6>Machinewise Loss</h6>
          <div className="card-machine">
            {machineLoss.map((mach, index) => (
              <div key={index} className="machine-item">
                <span>
                  {mach.machine}
                  <strong> {mach.value}</strong>
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default MachinesCard;
