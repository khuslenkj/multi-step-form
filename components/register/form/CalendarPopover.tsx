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
import { format as formatdatefns, parseISO, startOfToday, subYears } from "date-fns";

const MIN_AGE = 13;

const latestBirthDate = () => subYears(startOfToday(), MIN_AGE);

type CalendarPopoverType = {
  control:Control,
  name: string
}

export const CalendarPopover = ({control, name}: CalendarPopoverType) => {
  
  const {field:{onChange, value}, fieldState} = useController({control, name})

const handleGetDate = (date:Date|undefined)=>{
  onChange(date)
}
const isDateDisabled = (date: Date) => {
    return date > latestBirthDate() || date < new Date(1900, 0);
  };


  return (
    <Popover>
  <PopoverTrigger render={<Button variant="outline" size='lg'/>} >
    <div className="w-full h-11 flex items-center gap-x-2.5 pl-3.5">
      <Calendar size={16} color="#45556C" />
      {value ? format(value, "PPP") : <span>Choose your birthday</span>}
    </div>
  </PopoverTrigger>
  <PopoverContent id={name}>
    <CalendarBasic autoFocus mode="single" className="rounded-lg border" selected={value} onSelect={handleGetDate} disabled={isDateDisabled} endMonth={latestBirthDate()}/>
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