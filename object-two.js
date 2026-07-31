let dog = {

    breed : "labro",
    color : "white",
    name : "tommy",

    dogEating : function (){

        console.log(this.name+" is eating");
    },

    dogSleeping : function (){

        console.log(this.name+" is sleeping");

    }
}

/* console.log("breed of the dog is : "+dog.breed);
console.log("color of the dog is : "+dog.color);
console.log("name of the dog is : "+dog.name);

dog.dogEating();
dog.dogSleeping(); */

console.log(dog);