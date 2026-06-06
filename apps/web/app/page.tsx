import AppArea from "@workspace/ui/components/AppArea"
import { ChartAreaGradient } from "@workspace/ui/components/ChartAreaGradient"
import ExampleChart from "@workspace/ui/components/ExampleChart"
import PieChartt from "@workspace/ui/components/PieChartt"
import PieChart1 from "@workspace/ui/components/PieChart1"

import PieChart2 from "@workspace/ui/components/PieChart2"
import RadicalChart from "@workspace/ui/components/RadicalChart"
import TodoList from "@workspace/ui/components/TodoList"
import BarChartt from "@workspace/ui/components/BarChartt"
import { CardDemo } from "@workspace/ui/components/cardcomponent/CardDemo"
import CardList from "@workspace/ui/components/cardcomponent/CardList"

export default function Page() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
      <div className="flex justify-center rounded-2xl bg-primary-foreground p-4 sm:col-span-1 md:col-span-1 lg:col-span-2">
        <ExampleChart />
      </div>
      <div className="flex justify-center rounded-2xl bg-primary-foreground p-4 sm:col-span-1 md:col-span-1 lg:col-span-2">
        <PieChart2 />
      </div>
      <div className="flex justify-center rounded-2xl bg-primary-foreground p-4 sm:col-span-1 md:col-span-1 lg:col-span-2">
        <PieChart1 />
      </div>
      <div className="flex justify-center rounded-2xl bg-primary-foreground p-4 sm:col-span-1 md:col-span-1 lg:col-span-2">
        <RadicalChart />
      </div>
      <div className="flex justify-center rounded-2xl bg-primary-foreground p-4 sm:col-span-1 md:col-span-1 lg:col-span-2">
        <AppArea />
      </div>
      <div className="flex justify-center rounded-2xl bg-primary-foreground p-4 sm:col-span-1 md:col-span-1 lg:col-span-2">
        <BarChartt />
      </div>
      <div className="flex justify-center rounded-2xl bg-primary-foreground p-4 sm:col-span-1 md:col-span-1 lg:col-span-2">
        <PieChartt />
      </div>
      <div className="flex justify-center rounded-2xl bg-primary-foreground p-4 sm:col-span-1 md:col-span-1 lg:col-span-2">
        <PieChart1 />
      </div>
      <div className="flex justify-center rounded-2xl bg-primary-foreground p-4 sm:col-span-1 md:col-span-1 lg:col-span-2">
        <CardList title="Popular Content" />
      </div>
      <div className="flex justify-center rounded-2xl bg-primary-foreground p-4 sm:col-span-1 md:col-span-1 lg:col-span-2">
        <CardList title="latestTransactions" />
      </div>

      <div className="flex justify-center rounded-2xl bg-primary-foreground p-4 sm:col-span-1 md:col-span-1 lg:col-span-2">
        <CardDemo />
      </div>
      <div className="flex justify-center rounded-2xl bg-primary-foreground p-4 sm:col-span-1 md:col-span-1 lg:col-span-2">
        <TodoList />
      </div>
      <div className="flex justify-center rounded-2xl bg-primary-foreground p-4 sm:col-span-1 md:col-span-1 lg:col-span-4">
        <CardDemo />
      </div>
    </div>
  )
}
