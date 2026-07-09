import { useState } from "react";
import { Pila } from "../structures/Pila";
import { HistoryList } from "./HistoryList";

interface HistoryEntry {
  expression: string;
  result: number;
}

export function Calculator() {
  const [display, setDisplay] = useState<string>("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState<boolean>(false);
  const [historyStack, setHistoryStack] = useState<Pila<HistoryEntry>>(
    new Pila<HistoryEntry>()
  );

  function calculate(first: number, second: number, op: string): number {
    if (op === "+") return first + second;
    if (op === "-") return first - second;
    if (op === "×") return first * second;
    if (op === "÷") return second === 0 ? first : first / second;

    return second;
  }

