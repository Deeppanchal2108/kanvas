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

export default function SelectSortOrder({ value, onChange }: { value: 'newest' | 'oldest', onChange: (value: 'newest' | 'oldest') => void }) {
    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="w-[180px] rounded-lg font-outfit bg-secondary ">
                <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent className="font-outfit bg-secondary">
                <SelectGroup >
                    <SelectLabel>Sort order</SelectLabel>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="oldest">Oldest</SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}
