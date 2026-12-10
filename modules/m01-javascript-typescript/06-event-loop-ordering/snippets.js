console.log("start");

setTimeout(() => {
  console.log("timeout-1");
  Promise.resolve().then(() => {
    console.log("timeout-1-then");
  });
}, 0);

Promise.resolve()
  .then(() => {
    console.log("then-1");
    queueMicrotask(() => {
      console.log("micro-from-then");
    });
  })
  .then(() => {
    console.log("then-2");
  });

queueMicrotask(() => {
  console.log("micro-1");
});

setTimeout(() => {
  console.log("timeout-2");
}, 0);

console.log("end");
