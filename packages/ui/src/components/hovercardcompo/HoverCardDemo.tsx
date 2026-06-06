import { Button } from "@workspace/ui/components/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@workspace/ui/components/hover-card"
import { Ambulance, Baby, BadgeCheck, Bug } from "lucide-react"

export function HoverCardDemo() {
  return (
    <div className="bg-primary-foreground">
      <HoverCard openDelay={100} closeDelay={100}>
      <HoverCardTrigger asChild>
        <Button variant="link">
          HOver over
          <div className="flex gap-2 p-2">
            <BadgeCheck
            size={36}
            className="rounded-full border-1 border-blue-200 bg-blue-500"
          />
          <Ambulance  className="rounded-full border-1 border-green-200 bg-green-500"/>
          <Baby  className="rounded-full border-1 border-rose-200 bg-rose-500"/>
          <Bug  className="rounded-full border-1 border-orange-200 bg-orange-500"/>
          </div>
        </Button>
        {/* <BadgeCheck /> */}
      </HoverCardTrigger>
      <HoverCardContent className="flex w-74 flex-col gap-0.5">
        <div className="font-semibold">@nextjs</div>
        <div>The React Framework – created and maintained by @vercel.</div>
        <div className="mt-1 text-xs text-muted-foreground">
          Joined December 2021
        </div>
      </HoverCardContent>
    </HoverCard>
  
    </div>
  )
}
