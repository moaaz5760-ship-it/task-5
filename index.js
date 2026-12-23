//task 1 

function volumeOfBox(sizes) {
    return sizes.width * sizes.length * sizes.height;
}

console.log(volumeOfBox({ width: 2, length: 5, height: 1 }));
console.log(volumeOfBox({ width: 4, length: 2, height: 2 }));
console.log(volumeOfBox({ width: 2, length: 3, height: 5 })); 


//task 2 

function cityFacts(city) {
  return `${city.name} has a population of ${city.population} and is situated in ${city.continent}`;
}

console.log(cityFacts({
  name: "Paris",
  population: "2,140,526",
  continent: "Europe"
}));

console.log(cityFacts({
  name: "Tokyo",
  population: "13,929,286",
  continent: "Asia"
}));

//task  3 

function freeShipping(order) {
    let total = 0;

    for (let item in order) {
        total += order[item];
    }

    return total > 50;
}

console.log(freeShipping({ "Shampoo": 5.99, "Rubber Ducks": 3.99 }));
console.log(freeShipping({ "Flatscreen TV": 399.99 }));
console.log(freeShipping({ "Monopoly": 11.99, "Secret Hitler": 24.99 })); 


//task 4 

function toArray(obj) {
    return Object.entries(obj);
}


console.log(toArray({ a: 1, b: 2 }));


console.log(toArray({ shrimp: 15, tots: 12 }));


console.log(toArray({}));

//task  5 

function getBudgets(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i].budget;
    }

    return sum;
}

console.log(getBudgets([
    { name: "John", age: 21, budget: 23000 },
    { name: "Steve", age: 32, budget: 40000 },
    { name: "Martin", age: 16, budget: 2700 }
]));


console.log(getBudgets([
    { name: "John", age: 21, budget: 29000 },
    { name: "Steve", age: 32, budget: 32000 },
    { name: "Martin", age: 16, budget: 1600 }
])); 

//task  6 

const getStudentsWithNamesAndTopNotes = (arr) => {
    return arr.map(student => ({
        name: student.name,
        topNote: student.notes.length > 0
            ? Math.max(...student.notes)
            : 0
    }));
};

console.log(getStudentsWithNamesAndTopNotes([
    { name: "John", notes: [3, 5, 4] },
    { name: "Max", notes: [1, 4, 6] },
    { name: "Zygmund", notes: [1, 2, 3] }
]));

console.log(getStudentsWithNamesAndTopNotes([
    { name: "Ali", notes: [7, 8, 9] },
    { name: "Omar", notes: [] }
])); 
 

//task  7 

function determineWinnerOfFight(obj) {
    let me = 0;
    let spouse = 0;

    for (let round in obj) {
        if (obj[round].me > obj[round].spouse) {
            me++;
        } 
        else if (obj[round].spouse > obj[round].me) {
            spouse++;
        }
    }

    if (me > spouse) {
        return "ME!";
    } 
    else if (spouse > me) {
        return "SPOUSE!";
    } 
    else {
        return "NOBODY!";
    }
}

console.log(determineWinnerOfFight({
    round1: { me: 10, spouse: 5 },
    round2: { me: 5, spouse: 20 },
    round3: { me: 10, spouse: 10 }
}));

console.log(determineWinnerOfFight({
    round1: { me: 40, spouse: 5 },
    round2: { me: 9, spouse: 10 },
    round3: { me: 9, spouse: 10 }
}));