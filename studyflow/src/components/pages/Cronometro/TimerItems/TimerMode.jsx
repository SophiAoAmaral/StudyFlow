import React from 'react'

export const TimerMode = () => {
  return (
    <div className="flex justify-center">
      <div className="inline-flex items-center bg-gray-100 rounded-xl p-1 gap-1">

        <button
          type="button"
          className="bg-white shadow-sm rounded-lg px-4 py-2 text-xs md:text-sm font-medium text-gray-800"
        >
          Cronômetro livre
        </button>

        <button
          type="button"
          disabled
          className="flex items-center gap-2 px-3 py-2 text-xs md:text-sm text-gray-500 cursor-not-allowed"
        >
          Pomodoro

          <span className="text-[10px] font-medium text-primary">
            Em breve
          </span>
        </button>

      </div>
    </div>
  )
}
