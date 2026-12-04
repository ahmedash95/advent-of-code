const fs = require('fs');
let cases = fs.readFileSync('02_input.txt', 'utf-8')
    .split('\n')
    .map(x => x.split(''))
    .filter(x => x.length > 0);


console.log("Part 1:");
cases.forEach(instructions => solve(instructions));


function solve(list) {
    const rounds = ['r', 'o', 'y', 'g', 'b', 'v'];
    let val = 0;

    let current = 0;
    for (let i = 0; i < list.length; i++) {
        let next = rounds.indexOf(list[i]);
        val += distance(current, next);
        current = next;
    }



    console.log(val);
}

function distance(current, next) {
    return (next - current + 5) % 6 + 1
}


console.log("Part 2:");
cases.forEach(instructions => solve2(instructions));

function solve2(list) {
    const pick = [..."oygbv"].findIndex(c => list.includes(c));

    const val = 6 * list.length - (pick < 0 ? 0 : 5 - pick);

    console.log(val);
}
