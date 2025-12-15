const echarts = require('echarts');
const { createCanvas } = require('canvas');

module.exports = function generateChart() {
  const width = 800;
  const height = 400;

  const canvas = createCanvas(width, height);
  const chart = echarts.init(canvas);

  chart.setOption({
    title: { text: 'Sales' },
    tooltip: {},
    xAxis: {
      type: 'category',
      data: ['Jan', 'Feb', 'Mar', 'Apr']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        data: [1, 2, 3, 4],
        type: 'bar'
      }
    ]
  });

  const base64 = canvas.toDataURL('image/png');

  chart.dispose();
  return base64;
};
