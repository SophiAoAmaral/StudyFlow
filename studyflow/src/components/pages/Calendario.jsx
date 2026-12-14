import React from 'react'
import {CalendarHeader} from '../pages/Calendar/CalendarHeader'
import { useState } from 'react'
export const Calendario = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const handlePreviousMonth = () => {
  setCurrentDate((prev) =>
    new Date(
      prev.getFullYear(),
      prev.getMonth() - 1,
      1
    )
  );
};

const handleNextMonth = () => {
  setCurrentDate((prev) =>
    new Date(
      prev.getFullYear(),
      prev.getMonth() + 1,
      1
    )
  );
};

const handleToday = () => {
  setCurrentDate(new Date());
};
  return (
    <div>
      <CalendarHeader/>
    </div>
  )
}
