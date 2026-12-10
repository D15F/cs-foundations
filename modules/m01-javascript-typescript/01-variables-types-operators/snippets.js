function format(value) {
  if (Array.isArray(value)) {
    return `[${value.map((item) => format(item)).join(", ")}]`;
  }
  if (typeof value === "string") {
    return JSON.stringify(value);
  }
  if (typeof value === "number" && Number.isNaN(value)) {
    return "NaN";
  }
  if (value === undefined) {
    return "undefined";
  }
  if (value === null) {
    return "null";
  }
  return String(value);
}

function report(number, run) {
  try {
    console.log(`${number}: ${format(run())}`);
  } catch (error) {
    console.log(`${number}: ${error.name}`);
  }
}

report(1, () => {
  const input = "0";
  return [input == 0, input === 0, input == false, input === false];
});

report(2, () => {
  return [null == undefined, null === undefined, false == 0, false === 0];
});

report(3, () => {
  return ["8" + 1, "8" - 1, Number(""), Number("12px"), String(null)];
});

report(4, () => {
  const candidates = [0, 1, "", "0", null, undefined, NaN, "false"];
  const kept = [];
  for (const value of candidates) {
    if (value) {
      kept.push(value);
    }
  }
  return kept;
});

report(5, () => {
  return [[] == false, [] == ![], "" == 0, " " == 0, null == 0];
});
