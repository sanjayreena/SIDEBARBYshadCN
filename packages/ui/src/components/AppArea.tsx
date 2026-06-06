"use client"
import {
  ChartContainer,
  type ChartConfig,
} from "@workspace/ui/components/chart"

import { ChartTooltip, ChartLegend, ChartTooltipContent, ChartLegendContent } from "@workspace/ui/components/chart"
// import { ChartLegend, ChartLegendContent } from "@/components/ui/chart"
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "#1447e6",
  },
  mobile: {
    label: "Mobile",
    color: "#7f22fe",
  },
} satisfies ChartConfig

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
]

const AppArea = () => {
  return (
    <div className="flex flex-col gap-4 mt-20">
      <h1>revenue</h1>
      <ChartContainer config={chartConfig} className="min-h-[400px] lg:w-90 flex items-center justify-center">
        <AreaChart accessibilityLayer data={chartData}>
          {/* <CartesianGrid vertical={false} /> */}
          {/* <CartesianGrid horizontal={false} /> */}
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <YAxis
             
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <defs>
              <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="#00bcff"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="#00bcff"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="#193cb8"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="#193cb8"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
          <Area
              dataKey="mobile"
              type="natural"
              fill="url(#fillMobile)"
              fillOpacity={0.4}
              stroke="#00bcff"
              stackId="a"
            />
            <Area
              dataKey="desktop"
              type="natural"
              fill="url(#fillDesktop)"
              fillOpacity={0.4}
              stroke="#193cb8"
              stackId="a"
            />
        </AreaChart>
       
      </ChartContainer>
    </div>
  )
}

export default AppArea
