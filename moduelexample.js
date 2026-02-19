const CounterModule = (function () {
  let count = 0; // private

  function increment() {
    count++;
  }

  function getCount() {
    return count;
  }

  return {
    addOne: increment,
    value: getCount,
  };
})();

CounterModule.addOne();
console.log(`Count is now: ${CounterModule.value()}`);
CounterModule.addOne();
console.log(`Count is now: ${CounterModule.value()}`);
