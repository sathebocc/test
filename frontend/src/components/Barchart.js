import React from 'react';
import { ResponsiveBar } from '@nivo/bar';

const BarChart = ({
  data = [],
  xKey = "x",
  yKeys = [],
  height = 400,
  colors = { scheme: 'nivo' }
}) => {
  if (!data || !data.length) return <p>No data</p>;

  return (
    <div style={{ height }}>
      <ResponsiveBar
        data={data}
        keys={yKeys}              // dynamic Y values
        indexBy={xKey}            // dynamic X axis
        margin={{ top: 20, right: 130, bottom: 150, left: 70 }}
        padding={0.3}
        valueScale={{ type: 'linear' }}
        indexScale={{ type: 'band', round: true }}
        colors={colors}
        axisBottom={{
        tickRotation: -45,   // 👈 rotate labels
        //   legend: xKey,
          legendPosition: 'middle',
          legendOffset: 32
        }}
        axisLeft={{
          legend: yKeys.join(', '),
          legendPosition: 'middle',
          legendOffset: -60
        }}
      />
    </div>
  );
};

export default BarChart;