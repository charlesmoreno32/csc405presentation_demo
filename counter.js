//counter.js

let count = 0; // private to this module file

export function increment() {
  count++;
}

export function getCount() {
  return count;
}
