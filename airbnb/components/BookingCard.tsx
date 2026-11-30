"use client";

import { useState } from "react";
import { DateRangePicker } from "./DateRangePicker";

type BookingCardProps = {
  price: number;
  minGuests: number;
  maxGuests: number;
};

const toDateInputValue = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const addDays = (dateValue: string, days: number) => {
  const date = new Date(`${dateValue}T12:00:00`);
  date.setDate(date.getDate() + days);
  return toDateInputValue(date);
};

export const BookingCard = ({ price, minGuests, maxGuests }: BookingCardProps) => {
  const [guests, setGuests] = useState(minGuests);
  const today = toDateInputValue(new Date());
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const minCheckOut = checkIn ? addDays(checkIn, 1) : addDays(today, 1);

  const handleCheckIn = (value: string) => {
    setCheckIn(value);
    if (checkOut && (!value || checkOut <= value)) {
      setCheckOut("");
    }
  };

  const nights = checkIn && checkOut && checkOut > checkIn
    ? Math.round((new Date(`${checkOut}T12:00:00`).getTime() - new Date(`${checkIn}T12:00:00`).getTime()) / 86400000)
    : 0;

  return (
    <aside className="h-fit rounded-lg border border-zinc-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
      <p className="mb-5 text-lg text-zinc-900"><span className="font-bold">€{price}</span> / noche</p>
      <DateRangePicker
        checkIn={checkIn}
        checkOut={checkOut}
        minCheckIn={today}
        minCheckOut={minCheckOut}
        onCheckInChange={handleCheckIn}
        onCheckOutChange={setCheckOut}
      />
      {nights > 0 && <p className="mb-4 text-sm text-zinc-700">{nights} noches · Total <span className="font-bold text-zinc-950">€{nights * price}</span></p>}
      <div className="mb-5 flex items-center justify-between">
        <span className="text-sm font-semibold text-zinc-800">Huéspedes</span>
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Reducir huéspedes" disabled={guests <= minGuests} onClick={() => setGuests((value) => value - 1)} className="grid size-11 place-items-center rounded-full border border-zinc-300 disabled:opacity-40">−</button>
          <span className="min-w-6 text-center font-semibold" aria-live="polite">{guests}</span>
          <button type="button" aria-label="Aumentar huéspedes" disabled={guests >= maxGuests} onClick={() => setGuests((value) => value + 1)} className="grid size-11 place-items-center rounded-full border border-zinc-300 disabled:opacity-40">+</button>
        </div>
      </div>
      <button type="button" className="min-h-12 w-full rounded-md bg-zinc-900 px-4 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2">Reservar</button>
    </aside>
  );
};
