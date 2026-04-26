import React, { useEffect, useState } from 'react';
import { ResponsiveHeatMap } from '@nivo/heatmap';

const NetKwhHeatmap = ({ heatmapData }) => {
  const [data, setData] = useState([]);
  

  useEffect(() => {
    setData(heatmapData);
  }, [heatmapData]);

  return (
    <div style={{ height: '500px', width: '1200px' }}>
     
      <ResponsiveHeatMap
        data={data}
        // keys={['value']}
        // indexBy="hour"
        margin={{ top: 60, right: 90, bottom: 60, left: 90 }}
        valueFormat=">-.1f"
        axisTop={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: -90,
            legend: '',
            legendOffset: 46
        }}
        axisRight={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: 0,
            // legend: 'country',
            legendPosition: 'middle',
            legendOffset: 70
        }}
        axisLeft={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: 0,
            // legend: 'country',
            legendPosition: 'middle',
            legendOffset: -72
        }}
        colors={{
            type: 'diverging',
            scheme: 'yellow_green_blue',
            divergeAt: 0.75,
            // minValue: -100000,
            // maxValue: 100000
            // minValue: 'auto',
            // maxValue: 'auto'
        }}
        emptyColor="#555555"
        legends={[
            {
                anchor: 'bottom',
                translateX: 0,
                translateY: 30,
                length: 400,
                thickness: 8,
                direction: 'row',
                tickPosition: 'after',
                tickSize: 3,
                tickSpacing: 4,
                tickOverlap: false,
                tickFormat: '>-.2s',
                title: 'Value →',
                titleAlign: 'start',
                titleOffset: 4
            }
        ]}
    />
    </div>
  );
};

export default NetKwhHeatmap;
