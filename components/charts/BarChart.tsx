// UITLEG:
// BarChart component.
//
// GEBRUIK:
// <BarChart data={data} />

'use client'

import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

export const BarChart = ({ data }: any) => <Bar data={data} />
