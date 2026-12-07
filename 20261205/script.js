//create an array
let fruits = ["Apple", "Banana", "Cherry", "berry"];

//accessing elements in the array
console.log(fruits[1]);

//taking data without array
let fruit1 = "mango";
let fruit2 = "grape";
let fruit3 = "kiwi";

//adding elements to the array
fruits.push("Date");

//removing elements from the array
fruits.pop("Date");

//length finding
console.log(fruits.length);

//Arrays of objects
let fruits1 = [
    { name: "Apple", color: "red"}, 
    { name: "Banana", color: "yellow"},
    {name:"orange", color:"orange"},
    {name:"Grape", color:"purple"},
    {name:"Kiwi", color:"green"},
    {name:"Blueberry", color:"blue"},
    {name:"Lemon", color:"bright yellow"},
    {name:"Peach", color:"pink"},
    {name:"Coconut", color:"brown"},
    {name:"Dragon fruit", color:"magenta"},
    {name:"Lime", color:"light green"},
    {name:"Plum", color:"dark purple"}
];

//Accessing objects in the array
console.log(fruits1[0].name);

//Array methods
//filter
let filteredFruits = fruits1.filter(fruit => fruit.color === "red");
console.log(filteredFruits);

//map
let fruitNames = fruits1.map(fruit => fruit.name);
console.log(fruitNames);

//map change color of fruit
let fruitColors = fruits1.map(fruit => {
    return { ...fruit, color: "blue" };
});
console.log(fruitColors);

//reduce
let totalFruits = fruits1.reduce((accumulator, fruit) => 
     accumulator + 1
, 0 );
console.log(totalFruits);

//combine all 3

let combinedFruits = fruits1
    .filter(fruit => fruit.color === "red")
    .map(fruit => fruit.name)
    .reduce((accumulator, name) => accumulator + ", " + name, "");
console.log(combinedFruits);

//im getting this error "Failed to load resource: the server responded with a status of 404 (Not Found)"
