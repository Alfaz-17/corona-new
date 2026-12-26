"use client"

import React from "react"

export const MarineLoader = () => {
  return (
    <div className="w-full min-h-[380px] flex justify-center items-center py-24">
      <div className="flex flex-col items-center gap-4">
        <div className="w-14 h-14 border-4 border-primary/15 border-t-accent rounded-full animate-spin" />
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary/70">
          Loading Inventory...
        </p>
      </div>
    </div>
  )
}
