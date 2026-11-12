import { useCountUp } from '../../hooks/useCountUp'

interface CountUpProps {
  value: number
  duration?: number
  suffix?: string
  decimals?: number
}

/** A number that counts up from 0 (or its previous value) when it mounts or changes. */
const CountUp = ({ value, duration, suffix = '', decimals = 0 }: CountUpProps) => {
  const current = useCountUp(value, duration)
  return (
    <>
      {current.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </>
  )
}

export default CountUp
