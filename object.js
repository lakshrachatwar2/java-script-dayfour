let car = {

    brand : "kia",
    modal : "cristal",
    milage : 20,
    color : "black",
    sunroofcolor : "grey",
    
    startCar : function (){

        console.log(this.brand + " has been started");

    },

    stopCar : function (){

        console.log(this.brand+" car has been stopped");

    },

    carDetails : function (){

        console.log("brand of the car is "+this.brand);
        console.log("modal of the car is "+this.modal);
        console.log("milage of the car is "+this.milage);
        console.log("color of the car is "+this.color);
        console.log("sunroof color of the car is "+this.sunroofcolor);
    }


}

/* console.log(car.brand="Honda");
console.log(car.modal="Fastest");
console.log(car.milage=20);
console.log(car.color="Red");
console.log(car.sunroofcolor="white");

console.log(car.startCar());
console.log(car.stopCar());
console.log(car.carDetails()); */

// car.tax=100000;

// console.log(car.tax);

//console.log(car);

/* delete car.tax;

console.log(car); */

car.milage=22;

for(let i in car){

    console.log(i+car[i]);
}