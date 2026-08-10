let marvel_heros= ["thor", "Ironman", "spiderman"]
let dc_heros =["superman","flash","batman"]

//.push(dc_heros)
// console.log(marvel_heros)
//console.log(marvel_heros[3] [1])

//const all_heros= marvel_heros.concat(dc_heros);
//console.log(all_heros)

let all_new_heros= [...marvel_heros, ...dc_heros]

//console.log(all_new_heros)

const another_array= [1,2,3,[4,5,6],7[5,8,[7,9]]]
const real_array= another_array.flat(Infinity);
console.log(another_array);





console.log(Array.isArray("SARFRAZ"));
console.log(Array.from("SARFRAZ"))
console.log(Array.from({name: "hitesh"})) // interesting





let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));


