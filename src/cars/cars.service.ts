import { Injectable, NotFoundException } from '@nestjs/common';
import { Car, CreateCar } from 'src/core/models/car.entity';

@Injectable()
export class CarsService {
    private cars : Car[] = [
        {
            id:1,
            name:"Toyota",
            model:2025,
            description:"Camry"
        },
        {
            id:2,
            name:"Tesla",
            model:2025,
            description:"Model S"
        },
        {
            id:3,
            name:"Mazda",
            model:2025,
            description:"Mazda 6E"
        },
    ]

    getAllCars() : Car[]{
        return this.cars;
        // return this.carsService.getAllCars()
    }

    getCarById(id:number) : Car | undefined {
        const car = this.cars.find(c=> c.id === id);
        if(!car) throw new NotFoundException(`Car with id: ${id} doesnt exit`);
        return car;
    }

    createCar(car: CreateCar) : Car{
        // Obtener el id del ultimo elemento
        // Crear un arreglo de puros Ids
        const ids = this.cars.map(c => c.id);
        const nextId = Math.max(...ids)+1;
            const newCar : Car ={
                id: nextId,
                name : car.name,
                model: car.model,
                description : car.description
            };
            this.cars.push(newCar);
            return newCar;
    }

    updateCar(id: number, car: CreateCar) : Car {
        const carIndex = this.cars.findIndex(c => c.id === id);
        if(carIndex === -1) throw new NotFoundException(`Car with id: ${id} doesn't exist`);
        
        const updatedCar: Car = {
            id,
            ...car
        };
        this.cars[carIndex] = updatedCar;
        return updatedCar;
    }

    deleteCar(id: number) : void {
        const carIndex = this.cars.findIndex(c => c.id === id);
        if(carIndex === -1) throw new NotFoundException(`Car with id: ${id} doesn't exist`);
        
        this.cars.splice(carIndex, 1);
    }
}
