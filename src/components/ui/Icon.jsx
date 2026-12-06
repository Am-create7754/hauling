import { ShieldCheck, Truck, HardHat, CalendarClock, Wrench, Radio } from 'lucide-react'

const map = { ShieldCheck, Truck, HardHat, CalendarClock, Wrench, Radio }

export default function Icon({ name, ...props }) {
  const C = map[name] ?? Truck
  return <C {...props} />
}
