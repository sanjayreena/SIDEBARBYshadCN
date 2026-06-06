import React from "react"
import { Field, FieldLabel } from "@workspace/ui/components/field"
import { Progress } from "@workspace/ui/components/progress"

const ProgressWithLabel = () => {
  return (
    <div>
      {" "}
      <Field className="w-full max-w-sm mt-2 p-2">
        <FieldLabel htmlFor="progress-upload" className="flex-col gap-1 items-start">
          <span>Upload progress</span>
          <span className="ml-auto">66%</span>
        </FieldLabel>
        <Progress value={66} id="progress-upload" />
      </Field>
    </div>
  )
}

export default ProgressWithLabel
