"use client"
import React from "react"
import Link from "next/link"

import { AvatarGroupExample } from "@workspace/ui/components/AvatarGroupExample"
import { AvatarWithBadge } from "@workspace/ui/components/AvatarWithBadge"
import { ModeToggle } from "@workspace/ui/components/ModeToggle"
import { SidebarTrigger, useSidebar } from "@workspace/ui/components/Sidebar"
import { useTheme } from "next-themes"
import { ToggleRight } from "lucide-react"

const Navbar = () => {
   

  return (
    <nav className="w-full bg-black text-white ">
      <div className="flex items-center justify-between px-5 py-3">
        {/* LEFT */}
        
        <SidebarTrigger />
        <Link href="/">DASHBOARD</Link>

        {/* RIGHT */}
        <div className="flex items-center gap-3">
          <ModeToggle />
          <AvatarGroupExample />
          <Link href="/">
            <AvatarWithBadge />
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
