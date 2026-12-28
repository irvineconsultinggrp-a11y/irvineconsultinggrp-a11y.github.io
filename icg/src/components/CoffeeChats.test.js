import React, { act } from "react";
import { createRoot } from "react-dom/client";
import CoffeeChats from "./CoffeeChats";
import { getMembersByCategory } from "../data/teamMembers";

test("Winter roster counts", () => {
  expect(["executives", "directors", "associates"].map(key => getMembersByCategory(key).length)).toEqual([2, 9, 13]);
});

test("bookings appear and expire in an open tab on Pacific time", () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  jest.useFakeTimers("modern");
  jest.setSystemTime(new Date("2026-12-29T07:59:59Z"));
  const el = document.createElement("div");
  const root = createRoot(el);
  try {
    act(() => root.render(<CoffeeChats />));
    expect(el.querySelectorAll("a")).toHaveLength(0);
    expect(el.querySelectorAll("span")).toHaveLength(5);
    act(() => jest.advanceTimersByTime(1000));
    expect(el.querySelectorAll("a")).toHaveLength(0);
    act(() => root.render(<CoffeeChats enabled />));
    expect(el.querySelectorAll('a[href^="https://calendly.com/"]')).toHaveLength(5);
    act(() => jest.advanceTimersByTime(9 * 86400000 - 1));
    expect(el.querySelectorAll("a")).toHaveLength(5);
    act(() => jest.advanceTimersByTime(1));
    expect(el.querySelectorAll("a")).toHaveLength(0);
  } finally {
    act(() => root.unmount());
    jest.useRealTimers();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});
