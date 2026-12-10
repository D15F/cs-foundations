function format(value) {
  if (Array.isArray(value)) {
    return `[${value.map((item) => format(item)).join(", ")}]`;
  }
  if (typeof value === "string") {
    return JSON.stringify(value);
  }
  if (value === undefined) {
    return "undefined";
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
  var label = "outer";
  if (true) {
    var label = "inner";
  }
  return label;
});

report(2, () => {
  let count = 1;
  const tag = "A";
  {
    let count = 2;
    const tag = "B";
  }
  return [count, tag];
});

report(3, () => {
  const steps = [];
  if (true) {
    var leaked = "from-var";
    let hidden = "from-let";
    const locked = "from-const";
    steps.push(hidden);
    steps.push(locked);
  }
  steps.push(leaked);
  try {
    steps.push(hidden);
  } catch (error) {
    steps.push(error.name);
  }
  try {
    steps.push(locked);
  } catch (error) {
    steps.push(error.name);
  }
  return steps;
});
