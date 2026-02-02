// UITLEG:
// PieChart component.
//
// GEBRUIK:
// <PieChart data={data} />

'use client'

import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

export const PieChart = ({ data }: any) => <Pie data={data} />
