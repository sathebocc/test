import React from "react";
import { ResponsiveLine } from "@nivo/line";

const LineChart = ({ data, xKey, yKey }) => {
  // Transform data into Nivo format
  const chartData = [
    {
      id: "Series 1",
      data: (data || [])
        .filter((d) => d[xKey] != null && d[yKey] != null)
        .map((d) => ({
          x: d[xKey],
          y: d[yKey],
        })),
    },
  ];

  if (!chartData[0].data.length) {
    return <p>No data available</p>;
  }

  return (
    <div style={{ height: "500px" }}>
      <ResponsiveLine
        data={chartData}
        margin={{ top: 50, right: 50, bottom: 60, left: 70 }}
        
        xScale={{ type: "point" }}   // use "time" if dates
        yScale={{ type: "linear", stacked: false }}
        
        axisBottom={{
          legend: xKey,
          legendOffset: 40,
          legendPosition: "middle",
        }}
        axisLeft={{
          legend: yKey,
          legendOffset: -50,
          legendPosition: "middle",
        }}

        pointSize={6}
        pointBorderWidth={2}
        useMesh={true}
        enableSlices="x"

        colors={{ scheme: "nivo" }}
      />
    </div>
  );
};

export default LineChart;       