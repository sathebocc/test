import React from 'react';
import { ResponsiveBar } from '@nivo/bar';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../components/Theme';


const HorizontalBarChart = ({
  data,
  keys = ['value'],
  indexBy = 'label',
  layout = 'horizontal',
  margin = { top: 60, right: 100, bottom: 60, left: 250 },
  padding = 0.3,
  colors = { scheme: 'nivo' },
  borderColor = { from: 'color', modifiers: [['darker', 1.6]] },
  axisBottomLegend = 'Amount',
  axisLeftLegend = 'Category',
  lines = []
}) => {

  const fillPatterns = data.map((item) => ({
    match: { id: item[indexBy] },
    id: item.value % 2 === 0 ? 'dots' : 'lines',
  }));

  const CustomLineLayer = ({ xScale, yScale, innerHeight }) => {
    return (
      <>
        {lines.map((line, index) => {
          if (line.xValue == null) return null;

          const xPosition = xScale(line.xValue);
          if (xPosition == null) return null;

          return (
            <React.Fragment key={index}>
              <line
                x1={xPosition}
                x2={xPosition}
                y1={0}
                y2={innerHeight}
                stroke={line.color || 'red'}
                strokeWidth={2}
                strokeDasharray="4 4"
              />

              <text
                x={xPosition + 6}
                y={15 + index * 15}
                fill={line.color || 'red'}
                fontSize={12}
                fontWeight="bold"
              >
                {line.label}
              </text>
            </React.Fragment>
          );
        })}
      </>
    );
  };

  return (
    <ThemeProvider theme={theme}>
      <div style={{ height: '500px', width: '100%' }}>
        <ResponsiveBar
          data={data}
          keys={keys}
          indexBy={indexBy}
          layout={layout}
          margin={margin}
          padding={padding}
          colors={colors}
          borderColor={borderColor}

          axisTop={null}
          axisRight={null}

          axisBottom={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: 0,
            legend: axisBottomLegend,
            legendPosition: 'middle',
            legendOffset: 40
          }}

          axisLeft={{
            tickSize: 5,
            tickPadding: 10,
            tickRotation: 0,
            legend: axisLeftLegend,
            legendPosition: 'middle',
            legendOffset: -180
          }}

          labelSkipWidth={12}
          labelSkipHeight={12}
          labelTextColor={{ from: 'color', modifiers: [['darker', 1.6]] }}

          animate={true}
          motionStiffness={90}
          motionDamping={15}

          theme={{
            axis: {
              ticks: {
                text: {
                  fontSize: 11,
                  fill: theme.palette.text.primary, // 👈 uses MUI theme
                }
              }
            }
          }}

          defs={[
            {
              id: 'dots',
              type: 'patternDots',
              background: 'inherit',
              color: 'rgba(255, 255, 255, 0.3)',
              size: 4,
              padding: 1,
              stagger: true
            },
            {
              id: 'lines',
              type: 'patternLines',
              background: 'inherit',
              color: 'rgba(255, 255, 255, 0.3)',
              rotation: -45,
              lineWidth: 6,
              spacing: 10
            }
          ]}

          fill={fillPatterns}

          layers={[
            'grid',
            'axes',
            'bars',
            'markers',
            'legends',
            CustomLineLayer
          ]}
        />
      </div>
    </ThemeProvider>
  );
};

export default HorizontalBarChart;