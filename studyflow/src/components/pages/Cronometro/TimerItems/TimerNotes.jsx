import React from 'react'

export const TimerNotes = ({ notes, setNotes }) => {
  return (
    <div>
      <label
        htmlFor="study-notes"
        className="text-sm font-medium text-gray-700"
      >
        O que você está estudando?
        <span> · opcional</span>
        <textarea
          id="study-notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ex.: Revisão de exercícios"
          rows={3}
          maxLength={500}
          className="w-full border border-gray-200 rounded-lg p-3 mt-2 text-sm outline-none focus:border-primary resize-none"
        />
        <p className="text-xs text-gray-400 text-right">{notes.length}/500</p>
      </label>
    </div>
  );
}
