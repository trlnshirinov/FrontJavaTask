const persons = [
  {
    id: 1,
    firstname: "Dan",
    lastname: "Tiger",
    image: "url",
    birthday: "03.18.1990",
    gender: "male",
    hobbie: ["Football", "Reading"],
    nationality: "switzerland",
    friends: [325330, 325334],
    residence: 10041
  },
  {
    id: 2,
    firstname: "Fan",
    lastname: "Tiger",
    image: "url",
    birthday: "03.18.2005",
    gender: "male",
    hobbie: ["Football", "Reading"],
    nationality: "switzerland",
    friends: [325330, 325334],
    residence: 10041
  },
  {
    id: 3,
    firstname: "Frank",
    lastname: "Lion",
    image: "url",
    birthday: "10.05.1991",
    gender: "male",
    hobbie: ["walking", "basketball"],
    nationality: "syria",
    friends: ["", "", ""],
    residence: 10041
  },
  {
    id: 4,
    firstname: "Bilal",
    lastname: "Zakki",
    image: "url",
    birthday: "08.19.1999",
    gender: "female",
    hobbie: ["swimming", "walking"],
    nationality: "canda",
    friends: [325330, 325326],
    residence: 10012
  },
  {
    id: 10,
    firstname: "Omar",
    lastname: "Khaled",
    image: "url",
    birthday: "01.11.2001",
    gender: "male",
    hobbie: ["basketball", "swimming"],
    nationality: "jordan",
    friends: [],
    residence: 10041
  },
  {
    id: 11,
    firstname: "Maria",
    lastname: "Costa",
    image: "url",
    birthday: "02.24.1992",
    gender: "female",
    hobbie: ["traveling", "reading"],
    nationality: "portugal",
    friends: [325333],
    residence: 10025
  },
  {
    id: 12,
    firstname: "Eren",
    lastname: "Demir",
    image: "url",
    birthday: "05.10.1997",
    gender: "male",
    hobbie: ["gym", "movies"],
    nationality: "turkey",
    friends: [],
    residence: 10041
  },
  {
    id: 13,
    firstname: "Nora",
    lastname: "Schmidt",
    image: "url",
    birthday: "11.03.1989",
    gender: "female",
    hobbie: ["painting", "hiking"],
    nationality: "austria",
    friends: [325326, 325334],
    residence: 10010
  },
  {
    id: 14,
    firstname: "Hakim",
    lastname: "Rahman",
    image: "url",
    birthday: "03.03.1994",
    gender: "male",
    hobbie: ["football", "programming"],
    nationality: "morocco",
    friends: [],
    residence: 10014
  }
]

//find functionu

function findById(arr, id) {
  return arr.find(p => p.id === id);
}

console.log(findById(persons,3));

//gender tapmag ucun olan functionu

function filterByGender(arr, gender) {
  return arr.filter(p => p.gender === gender);
}

console.log(filterByGender(persons, "male"));
console.log(filterByGender(persons, "female"));


//object elave eden function

const newPerson = {
  id: 313,
  firstname: "Terlan",
  lastname: "Shirinov",
  image: "url",
  birthday: "25.01.2006",
  gender: "male",
  hobbie: ["car"],
  nationality: "azerbaijan",
  friends: [],
  residence: 10313
};

persons.unshift(newPerson);
persons.push(newPerson);


//5ci indexe elave eliyib silmey

const p1 = { id: 101 };
const p2 = { id: 102 };
const p3 = { id: 103 };

persons.splice(5, 3, p1, p2, p3);


//en boyuyu tapan function

  function findMax(arr) {
  return Math.max(...arr);
}

console.log(findMax([3, 10, 2, 88, 4]));


//indeksu tapan function


function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1; 
}

console.log(linearSearch([5, 8, 2, 9], 2));



//butun ededlerin ceminii tapan function



function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}

console.log(sumArray([2, 3, 5])); 





//fibonacci functionu


function fibonacci(n) {
  const result = [0, 1];

  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }

  return result.slice(0, n);
}

console.log(fibonacci(10));



//palindrom



function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/ /g, "");
  const reversed = cleaned.split("").reverse().join("");
  return cleaned === reversed;
}

console.log(isPalindrome("madam"));   






