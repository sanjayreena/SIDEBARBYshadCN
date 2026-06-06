import {
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@workspace/ui/components/sheet"
import * as z from "zod"
import { FormRhfTextarea } from "@workspace/ui/components/sheets/FormRhfTextarea"
import { FormRhfSelect } from "@workspace/ui/components/sheets/FormRhfSelect"
import { FormRhfCheckbox } from  "@workspace/ui/components/sheets/FormRhfCheckbox"

const EditPage = () => {
  return (
    <SheetContent className="overflow-y-scroll" >
      <SheetHeader>
        <SheetTitle>Edit profile</SheetTitle>
        <SheetDescription>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim ipsa
          sapiente laboriosam iste reiciendis libero ab incidunt, deserunt
          aliquid eligendi expedita deleniti quam soluta, vero officiis natus
          modi numquam quae?
        </SheetDescription>

        <div className="flex flex-col gap-5">
          <FormRhfTextarea />
          <FormRhfSelect />
          <FormRhfCheckbox />
        </div>
      </SheetHeader>
    </SheetContent>
  )
}

export default EditPage
