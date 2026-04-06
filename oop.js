// // this farm 

// // sheep.eat(grass);
// // fox.eat(sheep);
// // grass.can't move alone 
// // farmer only can row
// // other farm 


// const charaters = [

//      { id: 1, name: "sheep", icon: "🐑" },
//      { id: 2, name: "fox", icon: "🦊" },
//      { id: 3, name: "farmer", icon: "👨‍🌾" },
//      { id: 4, name: "grass", icon: "🌿" },
// ];

// const user = [...charaters];

// user[0].name = "dog";

// console.log(user);
// console.log(charaters);


const charaters = [

     { id: 1, name: "sheep", icon: "🐑" },
     { id: 2, name: "fox", icon: "🦊" },
     { id: 3, name: "farmer", icon: "👨‍🌾" },
     { id: 4, name: "grass", icon: "🌿" },
];

// const currentPlace = structuredClone(charaters);
const currentPlace = charaters.map(c => ({...c}));

console.log(currentPlace);

