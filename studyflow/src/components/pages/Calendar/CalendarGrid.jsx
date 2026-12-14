import React from 'react'
import { CalendarDay } from './CalendarDay';

export const CalendarGrid = ({ currentDate , selectedDate,  onSelectDate, tasks = []}) => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const totalCells = Math.ceil(
        (firstDay + daysInMonth) / 7
        ) * 7;
    const days = Array.from(
        { length: totalCells },
        (_, index) => {
            return new Date(year, month, index - firstDay + 1);
        }
    );
    const getTasksForDate = (date) => {
    const dateKey = date.toLocaleDateString("sv-SE");

    return tasks.filter((task) => {
        return task.due_date?.slice(0, 10) === dateKey;
    });
};
  return (
    <div>

    <div className="grid grid-cols-7">

      {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map(
        (day) => (
          <div
            key={day}
            className="text-center text-xs font-medium text-gray-500 py-3"
          >
            {day}
          </div>
        )
      )}

    </div>

   <div className="grid grid-cols-7 border-t border-l border-gray-200">

  {days.map((date) => (
    <CalendarDay
      key={date.toDateString()}
      date={date}
      currentMonth={month}
      selectedDate={selectedDate}
      onSelectDate={onSelectDate}
      tasks={getTasksForDate(date)}
    />
  ))}

</div>

    </div>

  )
}
