"use strict";
// Implement Car class
class Car {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Car engine started");
    }
}
// Create instance & test it
const myCar = new Car("Toyota", "Camry", 2022);
myCar.start();
