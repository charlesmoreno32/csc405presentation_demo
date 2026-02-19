const CounterModule = (function () {
  let count = 0;

  function increment() {
    count++;
  }

  function getCount() {
    return count;
  }

  return {
    increment,
    getCount,
  };
})();

CounterModule.increment();
console.log(`Count is now: ${CounterModule.getCount()}`);
CounterModule.increment();
console.log(`Count is now: ${CounterModule.getCount()}`);
