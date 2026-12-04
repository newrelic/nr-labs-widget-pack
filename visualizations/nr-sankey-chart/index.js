import React from 'react';
import { AutoSizer } from 'nr1';
import SankeyChart from './sankey-chart';

function SankeyChartRoot(props) {
  return (
    <AutoSizer>
      {({ width, height }) => (
        <SankeyChart width={width} height={height} {...props} />
      )}
    </AutoSizer>
  );
}

export default SankeyChartRoot;
