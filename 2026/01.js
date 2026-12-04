let list = require('fs')
    .readFileSync('01_input.txt', 'utf-8')
    .split('\n')
    .map(Number);

let hash = [];
for (let i = 0; i < list.length; i++) {
    let num = list[i];
    hash[num] = hash[num] + 1 || 1;
};

let mostKeys = Object.keys(hash).sort((a, b) => hash[b] - hash[a]);
let [a, b, c] = mostKeys.slice(0, 3).map(Number);

console.log(`Part 1: ${a * b * c}`);

let leastKeys = Object.keys(hash).sort((a, b) => hash[a] - hash[b]);
let [d, e, f] = leastKeys.filter((x) => x > 0).slice(0, 3).map(Number);

console.log(`Part 2: ${d * e * f}`);
