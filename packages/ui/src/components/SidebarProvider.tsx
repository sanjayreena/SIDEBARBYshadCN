"use client"

import React, { createContext, useContext, useState } from "react"

type SidebarContextType = {
  isMobile: boolean
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  state: "expanded" | "collapsed"
}

const SidebarContext = createContext<SidebarContextType | null>(null)

export const SidebarProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [openMobile, setOpenMobile] = useState(false)

  const value: SidebarContextType = {
    isMobile: false, // you can improve later
    openMobile,
    setOpenMobile,
    state: openMobile ? "expanded" : "collapsed",
  }

  return (
    <SidebarContext.Provider value={value}>
      {children}
    </SidebarContext.Provider>
  )
}

// hook
export const useSidebar = () => {
  const context = useContext(SidebarContext)

  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.")
  }

  return context
}