"use client";
import { createContext, useContext } from "react";

export const ThemeCtx = createContext({ theme: "dark", toggle: () => {}, ready: false });
export const ReadyCtx = createContext(false);
export const useTheme = () => useContext(ThemeCtx);
export const useReady = () => useContext(ReadyCtx);
