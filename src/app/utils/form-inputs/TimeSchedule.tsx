
import React from "react";

type AvailableTime = {
  time: string;
};

type TimeScheduleProps = {
  setOnclick: (time: string) => void;
  selectedTime: string | null;
};

const availableTimes: AvailableTime[] = [
  { time: "08 AM to 09 AM" },
  { time: "09 AM to 10 AM" },
  { time: "10 AM to 11 AM" },
  { time: "11 AM to 12 PM" },
  { time: "12 PM to 01 PM" },
  { time: "01 PM to 02 PM" },
  { time: "02 PM to 03 PM" },
  { time: "03 PM to 04 PM" },
  { time: "04 PM to 05 PM" },
  { time: "05 PM to 06 PM" },
  { time: "06 PM to 07 PM" },
  { time: "07 PM to 08 PM" },
  { time: "08 PM to 09 PM" },
  { time: "09 PM to 10 PM" },
];

const TimeSchedule: React.FC<TimeScheduleProps> = ({ setOnclick, selectedTime }) => {
  return (
    <div className="grid gap-2 grid-cols-2 md:grid-cols-4">
      {availableTimes.map((timeSlot, index) => (
        <div
          className={`border rounded-md p-2 text-center cursor-pointer transition-colors ${
            selectedTime === timeSlot.time
              ? "bg-green-600 text-white border-green-700"
              : "border-gray-300 hover:border-green-600 hover:bg-green-50"
          }`}
          key={index}
          onClick={() => setOnclick(timeSlot.time)}
        >
          {timeSlot.time}
        </div>
      ))}
    </div>
  );
};

export default TimeSchedule;