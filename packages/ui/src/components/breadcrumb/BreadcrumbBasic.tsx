import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@workspace/ui/components/breadcrumb"
import CardList from "@workspace/ui/components/cardcomponent/CardList"
import Link from "next/link"
import { DropdownMenu } from "@workspace/ui/components/dropdown-menu"
import {
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"
import { Button } from "@workspace/ui/components/button"
import { HoverCardDemo } from "@workspace/ui/components/hovercardcompo/HoverCardDemo"
import ProgressWithLabel from "@workspace/ui/components/progress/ProgressWithLabel"
import Infomation from "@workspace/ui/components/breadcrumb/Infomation"
import { ExternalLink, Link2 } from "lucide-react"
import { SheetDemo } from  "@workspace/ui/components/sheets/SheetDemo"

export function BreadcrumbBasic() {
  return (
    <div>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">DASHBOARD</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="icon-sm" variant="ghost">
                  <BreadcrumbEllipsis />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <Link href="/">DASHBOARD</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/">DASHBOARD</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/">DASHBOARD</Link>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="#">USER</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>SANJAY</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mt-4 flex flex-col gap-8 xl:flex-row">
        {/* LEFT */}
        <div className="w-full space-y-6 xl:w-1/3">
          <div className="rounded-lg bg-primary-foreground p-2">
            <HoverCardDemo />
            <ProgressWithLabel />
          </div>
          <div className="flex flex-col gap-1 rounded-lg bg-primary-foreground p-4">
            <div className="flex justify-between">
              <HoverCardDemo />
             <SheetDemo></SheetDemo>
            </div>
            <ProgressWithLabel />
            <Infomation />
          </div>
          <div className="rounded-lg bg-primary-foreground p-4">
            <CardList title="Popular Content" />
          </div>
        </div>
        {/* RIGHT */}
        <div className="w-full space-y-6 xl:w-2/3">
          <div className="rounded-lg bg-primary-foreground p-4">
            <HoverCardDemo />
            <ProgressWithLabel />
          </div>
          <div className="rounded-lg bg-primary-foreground p-4">
            <HoverCardDemo />
            <ProgressWithLabel />
          </div>
        </div>
      </div>
    </div>
  )
}
