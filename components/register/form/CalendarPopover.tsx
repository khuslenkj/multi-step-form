import React from "react"
import { format } from "date-fns"
import { CalendarBasic } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Control, useController } from "react-hook-form"

type CalendarPopoverType = {
  control:Control,
  name: string
}

export const CalendarPopover = ({control, name}: CalendarPopoverType) => {
  
  const {field:{onChange, value}, fieldState} = useController({control, name})

const handleGetDate = (date:Date|undefined)=>{
  onChange(date)
}


  return (
    <Popover>
  <PopoverTrigger render={<Button variant="outline" size='lg'/>} >
    <div className="w-full h-11 flex items-center gap-x-2.5 pl-3.5">
      <Calendar size={16} color="#45556C" />
      {value ? format(value, "PPP") : <span>Choose your birthday</span>}
    </div>
  </PopoverTrigger>
  <PopoverContent id={name}>
    <CalendarBasic mode="single" className="rounded-lg border" selected={value} onSelect={handleGetDate}/>
    <div className="border-t px-3 py-2 text-sm text-muted-foreground">
          Selected:{" "}
          <span className="font-medium text-foreground">
            {value ? format(value, "PPP") : "None"}
          </span>
        </div>
  </PopoverContent>
</Popover>
  )
}