import React, { useEffect, useState } from "react";

const start = Date.parse("2026-12-29T00:00:00-08:00");
const end = Date.parse("2027-01-07T00:00:00-08:00");
const hosts = [
  ["Khang Nguyen", "khantn11-uci/icg-recruitment-coffee-chat-khang-nguyen"],
  ["Krish Marwah", "kmarwah-uci/icg-winter-27-coffee-chat"],
  ["Lucia Morales", "luciaam2-uci/30min"],
  ["Maxwell Huang", "huangmk1-uci/30min"],
  ["Megan Sinaga", "msinaga-uci/coffee-chats-megan-sinaga"],
];

export default function CoffeeChats({ enabled = process.env.REACT_APP_COFFEE_CHATS_ENABLED === "true" }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    let timer;
    function refresh() {
      clearTimeout(timer);
      const time = Date.now();
      setNow(time);
      const next = time < start ? start : end;
      if (time < next) timer = setTimeout(refresh, Math.min(next - time, 2147483647));
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const open = enabled && now >= start && now < end;
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 text-center text-icgblue">
      <h2 className="text-4xl md:text-6xl font-extrabold">Winter 2027 Coffee Chats</h2>
      <p className="mt-5 mb-8">{open ? "Choose a host to book by January 6 at 11:59 PM PT." : now >= end ? "Booking has closed." : "Booking is locked. Coffee chats run December 29 through January 6."}</p>
      <div className="flex flex-wrap justify-center gap-3">
        {hosts.map(([name, path]) => open ? (
          <a key={name} href={`https://calendly.com/${path}`} target="_blank" rel="noopener noreferrer"
            className="rounded-full bg-icgblue px-6 py-3 font-semibold text-white hover:opacity-90">
            {name} ↗
          </a>
        ) : <span key={name} className="rounded-full bg-gray-100 px-6 py-3 font-semibold">{name}</span>)}
      </div>
    </section>
  );
}
