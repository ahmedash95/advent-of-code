const fs = require('fs');
let content = fs.readFileSync('01_input.txt', 'utf-8');
let list = content.split('\n').map(Number);

let hash = [];
for (let i = 0; i < list.length; i++) {
    let num = list[i];
    hash[num] = (hash[num] || 0) + 1;
};

let sortedKeys = Object.keys(hash).sort((a, b) => hash[b] - hash[a]);
let top3 = sortedKeys.slice(0, 3).map(Number);
let result = top3.reduce((acc, val) => acc * val, 1);

console.log(result);

