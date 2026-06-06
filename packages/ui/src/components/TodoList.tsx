import React from "react"
import { ScrollArea } from "@workspace/ui/components/scroll-area"
import { CheckboxBasic } from "@workspace/ui/components/checkboxes/CheckboxBasic"
import { CheckboxDescription } from "@workspace/ui/components/checkboxes/CheckboxDescription"
import Link from 'next/link'
const TodoList = () => {
  return (
    <div className="">
      <div>
        <Link href="/user" className="mt-5 items-start">
          Todo List
        </Link>
      </div>

      <div className="mt-2 flex items-center justify-center">
        <ScrollArea className="flex h-[400px] w-[350px] items-center justify-center overflow-auto rounded-md border p-4">
          <div className="p-2 flex-col gap-2">
            <CheckboxDescription />
            <CheckboxBasic />
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}

export default TodoList
