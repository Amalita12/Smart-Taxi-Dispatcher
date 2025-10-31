const prompt = require("prompt-sync")();

let taxis= [
{id: 1, position: 10, available: true, timeRemaining: 0, totalRides:0},
{id: 2, position: 5, available: true, timeRemaining: 0, totalRides:0},
{id: 3, position: 11, available: true, timeRemaining: 0, totalRides:0},
{id: 4, position: 4, available: true, timeRemaining: 0, totalRides:0},
]
let requests = [ 
{ reqId: 1, position: 8, duration: 3, time: 1 },
{ reqId: 2, position: 3, duration: 4, time: 2 },
{ reqId: 3, position: 18, duration: 2, time: 4 },
{ reqId: 4, position: 7, duration: 5, time: 5 }
]

 // Calculer la distance entre chaque taxi et la request

let distances = []

for (let taxi of taxis) {         
  let diff = Math.abs(taxi.position - requests[0].position);
  distances.push(diff);
    }
console.log("Distances :", distances);


// afficher le minimun du tableau pour savoir la distance la plus courte
let min = distances[0];                      
for (let i = 1; i < distances.length; i++) {
    if (distances[i] < min){
         min = distances[i];
    }
}
console.log("la distance la plus courte est : ",min)

// afficher le taxi choisi 

for (let i=0;i<distances.length;i++){
   if( distances[i] === min ){
      taxichoisi= taxis[i]
      console.log("Le taxi choisi est :", taxichoisi)
   }
}

// gérer la durée du trajet 
if(taxichoisi){
    taxichoisi.available = false;
    for (let i =0; i<requests.length;i++){
    taxichoisi.timeRemaining = requests[0].duration;
    }
    taxichoisi.totalRides +=1;
}
console.log("le taxi a accepté une course donc",taxichoisi)


