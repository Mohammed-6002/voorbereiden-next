// UITLEG:
// LineChart component.
//
// GEBRUIK:
// <LineChart data={data} />

'use client'

import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

export const LineChart = ({ data }: any) => <Line data={data} />
