const charaters = [

     { id: 1, name: "sheep", icon: "🐑" },
     { id: 2, name: "fox", icon: "🦊" },
     { id: 3, name: "farmer", icon: "👨‍🌾" },
     { id: 4, name: "grass", icon: "🌿" },
];


// const currentPlace = structuredClone(charaters);
let currentPlace = charaters.map(c => ({ ...c }));

let boat = [];
let newPlace = [];
let left = true;

// console.log(!currentPlace.find(c => c.name === "abc"));



const $ = query => {

     if (query.startsWith("<")) {
          let test = query.replace("<", "");
          test = test.replace(">", "");
          return document.createElement(test);
     }

     if (query.startsWith(".")) {
          return document.querySelectorAll(query);
     }

     return document.querySelector(query);
}

const ship = $("#boat");



const render = () => {

     const current = $("#current");
     const new_place = $("#new-place");

     current.innerHTML = "";
     new_place.innerHTML = "";
     ship.innerHTML = "";

     currentPlace.forEach(state => {
          const li = $("<li>");
          const button = $("<button>");
          current.appendChild(li);
          li.appendChild(button);
          button.innerText = state.icon;
          // button.id = state.id
          li.className = state.name;
          li.style.margin = "10px";
          li.style.listStyle = "none";
          button.classList.add("buttons");
          // console.log(button) ;
     });

     if (boat.length > 0 && boat.length <= 2) {
          boat.forEach(item => {
               const p = $("<p>");
               ship.appendChild(p);
               p.textContent = item.icon;
               p.classList.add("items");
          })
     }

     if (newPlace.length >= 1) {
          newPlace.forEach(state => {
               const li = $("<li>");
               const btn = $("<button>");
               new_place.appendChild(li);
               li.appendChild(btn);
               btn.innerText = state.icon;
               // btn.id = state.id;
               li.className = state.name;
               li.style.margin = "10px";
               li.style.listStyle = "none";
               btn.classList.add("buttons");
          })
     }

     move();
     removeBoat();




}

const move = () => {

     const buttons = $(".buttons");

     buttons.forEach(btn => {

          btn.addEventListener("click", e => {

               // console.log(e.target.textContent);
               e.target.parentNode.remove();
               left ? index(currentPlace, btn.textContent) : index(newPlace, btn.textContent);
               // console.log(boat);
               render();
          })
     })
}
render();


function index(sub, icon) {

     const id = sub.findIndex(s => s?.icon === icon);
     console.log(id);

     if (id != -1) {

          let data = sub.splice(id, 1);
          data = data.pop();
          boat.push(data);

          if (boat.length > 2) {
               window.alert("boat weight can't lift 3");
               data = boat.pop();
               sub.push(data);
          }
     }
}

function removeBoat() {

     const items = $(".items");

     items.forEach(item => {
          item.addEventListener("click", function (e) {
               e.target.remove();
               left ? find(currentPlace, e.target.textContent) : find(newPlace, e.target.textContent);
               render();
               checkWin();
          })
     })
}


function find(sub, icon) {

     const id = boat.findIndex(b => b.icon === icon);

     if (id != -1) {
          let data = boat.splice(id, 1);
          data = data.pop();
          sub.push(data);
          console.log(sub);

     }
}



function start() {

     let startTime;
     let endTime;
     let duration;

     ship.addEventListener("mousedown", e => {

          startTime = new Date();
     })

     ship.addEventListener("mouseup", e => {

          endTime = new Date();

          duration = endTime - startTime;
          // console.log(duration);

          if (duration >= 300) {

               if (!boat.find(b => b.name === "farmer")) {
                    alert("Boat need to rowed by farmer");
                    return false;
               }

               // console.log(left);
               ship.style.marginLeft = left ? "80%" : "0%";
               left = !left;
               check();

               // console.log(left);               
               // render();
          }
     });

}

function check() {

     if (currentPlace.length == 2 || newPlace.length == 2) {

          if (currentPlace.find(c => c.name === "sheep") && currentPlace.find(c => c.name === "grass") || newPlace.find(n => n.name === "sheep") && newPlace.find(n => n.name === "grass")) {
               alert("you can't left Sheep with Grass Game Over");
               window.location.reload();
          }

          if (currentPlace.find(c => c.name === "sheep") && currentPlace.find(c => c.name === "fox") || newPlace.find(n => n.name === "sheep") && newPlace.find(n => n.name === "fox")) {
               alert("you can't left Sheep with Fox Game Over");
               window.location.reload();
          }
     }


}


start();

function checkWin() {
     if (currentPlace.length === 0 && newPlace.length === 4) {

          console.log("asd");

          if (newPlace.find(n => n.name === "farmer") && newPlace.find(n => n.name === "sheep") && newPlace.find(n => n.name === "fox") && newPlace.find(n => n.name === "grass")) {

               alert("You Win Congratulation");
               window.location.reload();
          }
     }
}