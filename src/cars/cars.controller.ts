import { Body, Controller, Delete, Get, NotFoundException, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { NotFoundError } from 'rxjs';
import type { Car, CreateCar } from 'src/core/models/car.entity';
import { CarsService } from './cars.service';

@Controller('cars')
export class CarsController {
    // El readonly significa que la propiedad no se puede modificar que no sea en el contructor
    constructor(private readonly carsService: CarsService){}

    @Get()
        findAllCars(){
            return this.carsService.getAllCars();
        }

    // localhost:3000/cars/3
    // NEST & ANGULAR ---> PIPES
    @Get(":id")
        getCarById(@Param("id",ParseIntPipe) id : number){
            return this.carsService.getCarById(id);
        }
    
    @Post()
        createCar(@Body() body : CreateCar){
            const result = this.carsService.createCar(body);
            return result;
        }
    
    @Put(":id")
        updateCar(@Param("id",ParseIntPipe) id : number, @Body() body : CreateCar){
            const result = this.carsService.updateCar(id, body);
            return result;
        }
    
    @Delete(":id")
        deleteCar(@Param("id",ParseIntPipe) id : number){
            this.carsService.deleteCar(id);
            return { message: `Car with id ${id} has been deleted` };
        }

    
}
