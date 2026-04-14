import React from "react";

function Card({ title, value, label, lastShift }) {
  return (
    <div className="card-box">
      <div className="card-header">
        <h6>{title}</h6>
        <span className="icon">
          <i className="fa-regular fa-share-from-square"></i>
        </span>
      </div>

      <div className="card-value">
        <h2>{value}</h2>
        <p className="last-shift">
          Last Shift:
          <strong> {lastShift}</strong>{" "}
        </p>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${value}` }}></div>
      </div>

      <div className="card-footer">
        {label?.map((item, index) => (
          <div key={index} className="label-item">
            <span>{item.name}</span>
            <br></br>
            <strong>
              {item.value} {item.unit}
            </strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Card;
