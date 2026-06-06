"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import {
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@workspace/ui/components/sheet"

import Fields from "@workspace/ui/components/sheets/Fields"

const EditPage2 = () => {
  return (
    <SheetContent className="overflow-y-scroll">
      <SheetHeader>
        <SheetTitle>Edit profile</SheetTitle>
        <SheetDescription>
          <Fields />
        </SheetDescription>
      </SheetHeader>
    </SheetContent>
  )
}

export default EditPage2
