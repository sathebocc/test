import { ResponsiveBar } from '@nivo/bar';

const HistogramChart = ({ data }) => {
  return (
    <div style={{ height: 400 }}>
      <ResponsiveBar
        data={data.map((d) => ({
          range: `${d.bin_start.toFixed(1)} - ${d.bin_end.toFixed(1)}`,
          count: d.count,
        }))}
        keys={['count']}
        indexBy="range"
        margin={{ top: 20, right: 20, bottom: 80, left: 60 }}
        padding={0.2}
        axisBottom={{
          tickRotation: -45,
          legend: 'Load (kW)',
          legendPosition: 'middle',
          legendOffset: 60,
        }}
        axisLeft={{
          legend: 'Frequency',
          legendPosition: 'middle',
          legendOffset: -40,
        }}
      />
    </div>
  );
};

export default HistogramChart;