"use client";

import type { ChangeEvent } from "react";

type DateRangePickerProps = {
  checkIn: string;
  checkOut: string;
  minCheckIn: string;
  minCheckOut: string;
  onCheckInChange: (value: string) => void;
  onCheckOutChange: (value: string) => void;
};

export const DateRangePicker = ({
  checkIn,
  checkOut,
  minCheckIn,
  minCheckOut,
  onCheckInChange,
  onCheckOutChange,
}: DateRangePickerProps) => {
  const handleCheckIn = (event: ChangeEvent<HTMLInputElement>) => onCheckInChange(event.target.value);

  return (
    <div className="mb-5 grid grid-cols-2 gap-2">
      <label className="text-xs font-semibold text-zinc-700">
        Entrada
        <input type="date" value={checkIn} min={minCheckIn} onChange={handleCheckIn} className="mt-1 min-h-11 w-full rounded-md border border-zinc-300 px-2 text-sm text-zinc-900" />
      </label>
      <label className="text-xs font-semibold text-zinc-700">
        Salida
        <input type="date" value={checkOut} min={minCheckOut} onChange={(event) => onCheckOutChange(event.target.value)} className="mt-1 min-h-11 w-full rounded-md border border-zinc-300 px-2 text-sm text-zinc-900" />
      </label>
    </div>
  );
};
