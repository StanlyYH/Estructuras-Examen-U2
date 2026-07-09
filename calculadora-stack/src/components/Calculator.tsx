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

  function handleDigit(digit: string): void {
    if (waitingForNewValue) {
      setDisplay(digit);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === "0" ? digit : display + digit);
    }
  }

  function handleDecimal(): void {
    if (waitingForNewValue) {
      setDisplay("0.");
      setWaitingForNewValue(false);
      return;
    }

    if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  }

  function handleOperator(op: string): void {
    const currentValue = Number(display);

    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operator !== null) {
      const result = calculate(previousValue, currentValue, operator);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setOperator(op);
    setWaitingForNewValue(true);
  }

  function handleEquals(): void {
    if (previousValue === null || operator === null) {
      return;
    }

    const currentValue = Number(display);
    const result = calculate(previousValue, currentValue, operator);
    const expression = `${previousValue} ${operator} ${currentValue}`;

    const nuevaPila = historyStack.clonar();

    nuevaPila.apilar({
      expression,
      result,
    });

    setHistoryStack(nuevaPila);
    setDisplay(String(result));
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNewValue(true);
  }

  function handleClear(): void {
    setDisplay("0");
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNewValue(false);
  }

function handleUndo(): void {
  if (historyStack.estaVacia()) {
    alert("No hay operaciones para deshacer");
    return;
  }

  const nuevaPila = historyStack.clonar();
  nuevaPila.desapilar();

  const resultadoAnterior = nuevaPila.verTope();

  if (resultadoAnterior) {
    setDisplay(String(resultadoAnterior.result));
  } else {
    setDisplay("0");
  }

  setHistoryStack(nuevaPila);
  setPreviousValue(null);
  setOperator(null);
  setWaitingForNewValue(true);
}

  const historyArray: HistoryEntry[] = [...historyStack];

  return (
    <div className="container">
      <div className="calculator">
        <div className="display">{display}</div>

        <div className="buttons">
  <button onClick={handleClear}>C</button>
  <button onClick={handleUndo}>Deshacer</button>
  <button onClick={() => handleOperator("÷")}>÷</button>
  <button onClick={() => handleOperator("×")}>×</button>

  <button onClick={() => handleDigit("7")}>7</button>
  <button onClick={() => handleDigit("8")}>8</button>
  <button onClick={() => handleDigit("9")}>9</button>
  <button onClick={() => handleOperator("-")}>-</button>

  <button onClick={() => handleDigit("4")}>4</button>
  <button onClick={() => handleDigit("5")}>5</button>
  <button onClick={() => handleDigit("6")}>6</button>
  <button onClick={() => handleOperator("+")}>+</button>

  <button onClick={() => handleDigit("1")}>1</button>
  <button onClick={() => handleDigit("2")}>2</button>
  <button onClick={() => handleDigit("3")}>3</button>
  <button onClick={handleEquals}>=</button>

  <button onClick={() => handleDigit("0")}>0</button>
  <button onClick={handleDecimal}>.</button>
</div>
      </div>

      <HistoryList history={historyArray} />
    </div>
  );
}