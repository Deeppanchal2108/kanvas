import * as React from "react"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function SelectVisibility({ value, onChange }: { value: 'all' | 'public' | 'private', onChange: (value: 'all' | 'public' | 'private') => void }) {
  return (
    <Select value={value} onValueChange={onChange}>
          <SelectTrigger className="w-[180px] rounded-lg font-outfit bg-secondary ">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
 <SelectContent className="font-outfit bg-secondary">
        <SelectGroup>
                  <SelectLabel>Visibility</SelectLabel>
          <SelectItem value="all">all</SelectItem>
          <SelectItem value="public">public</SelectItem>
          <SelectItem value="private">private</SelectItem>

        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
