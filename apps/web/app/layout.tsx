import { Geist, Geist_Mono } from "next/font/google"
import AppSidebar from "@workspace/ui/components/AppSidebar"
import { SidebarProvider } from "@workspace/ui/components/Sidebar"
import Navbar from "../components/Navbar"

import "@workspace/ui/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@workspace/ui/lib/utils"
import { cookies } from "next/headers"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const cookieStore = await cookies()
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true"
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        <ThemeProvider>
          <SidebarProvider defaultOpen={defaultOpen}>
            <div className="flex min-h-screen w-full">
              {/* SIDEBAR */}
              <div className="">
                <AppSidebar />
              </div>
            

            {/* MAIN */}
            <main className="flex flex-1 flex-col">
              <Navbar />
              <div className="flex-1 p-4">{children}</div>
            </main>
            </div>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
