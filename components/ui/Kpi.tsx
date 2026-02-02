// UITLEG:
// KPI component.
//
// GEBRUIK:
// <Kpi title="Aantal" value={10} previousValue={8} />

import { ArrowUp, ArrowDown } from 'lucide-react'

interface Props {
  title: string
  value: number
  previousValue: number
}

export const Kpi = ({ title, value, previousValue }: Props) => {
  const up = value >= previousValue
  const Icon = up ? ArrowUp : ArrowDown

  return (
    <div className="flex justify-between">
      <div>
        <p className="text-sm">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
      <Icon className={up ? 'text-green-500' : 'text-red-500'} />
    </div>
  )
}
