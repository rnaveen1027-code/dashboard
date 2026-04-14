import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMachines } from "../Action/MachineAction";
import ProductionCard from "../Component/ProductionCard";
import MachinesCard from "../Component/MachinesCard";
import UpcomingCard from "../Component/UpcomingCard";
import AverageDoff from "../Component/AverageDoff";
import Chart from "../Component/Chart";

function Dashboard() {
  const dispatch = useDispatch();

  const { data, loading, error } = useSelector(
    (state) => state.machines.machineData,
  );

  useEffect(() => {
    dispatch(fetchMachines());
  }, [dispatch]);

  if (loading) return <p>Loading....</p>;
  if (error) return <p>Error: {error}</p>;

  // Split Data
  const topCards = data?.filter((item) => item.id <= 4);
  const productionLoss = data?.find((item) => item.id === 5);
  const convertedData = data?.find((item) => item.converted40sKg);
  const upcomingDoff =
    data?.find((item) => item.upcomingDoff)?.upcomingDoff || [];
  const averageDoffData = data?.find((item) => item.averageDoff)?.averageDoff;

  const convertedCards = convertedData
    ? [
        { title: "Converted 40s Kg", ...convertedData.converted40sKg },
        { title: "Converted 40s GPSS", ...convertedData.converted40sGPSS },
      ]
    : [];

  return (
    <div className="gird-box  grid container-fluid mt-3">
      {topCards?.map((machine) => (
        <ProductionCard
          key={machine._id}
          title={machine.title}
          value={machine.value}
          lastShift={machine["Last Shift"]}
          label={machine.label}
        />
      ))}

      {productionLoss && (
        <MachinesCard
          title={productionLoss.title}
          value={productionLoss.value}
          unit={productionLoss.unit}
          lastShift={productionLoss.lastShift}
          machineLoss={productionLoss.machineLoss}
        />
      )}

      <div className="converted-column">
        {convertedCards.map((card, index) => (
          <MachinesCard
            key={index}
            title={card.title}
            value={card.value}
            unit={card.unit}
            lastShift={card.lastShift}
          />
        ))}
      </div>

      {upcomingDoff.length && <UpcomingCard machines={upcomingDoff} />}

      {averageDoffData && <AverageDoff averageDoff={averageDoffData} />}

      <div className="chart-wrap">
        <div className="chart-inner">
          {upcomingDoff && (
            <Chart title="Upcoming Doffs" chartMachine={upcomingDoff} />
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
