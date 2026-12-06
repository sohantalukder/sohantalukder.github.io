"use client"

import { useEffect, useState } from "react"

const format = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Dhaka", hour: "numeric", minute: "2-digit" })

/** Current time in Dhaka, refreshed every 30 seconds; renders nothing until mounted so SSR never disagrees. */
export function LocalTime() {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const timer = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(timer)
  }, [])

  return <span>Dhaka {now ? format.format(now).toLowerCase() : "--:--"}</span>
}
