package com.example.config;


import com.example.beans.Person;
import com.example.beans.Vehicle;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;



@Configuration

public class ProjectConfig {

    @Bean
    public Vehicle vehicle() {
        Vehicle vehicle = new Vehicle();
        vehicle.setName("Gypsy");
        return vehicle;
    }

//    @Bean
//    Person person() {
//        Person person = new Person();
//        person.setName("Rahul Kunainta");
//        person.setVehicle(vehicle());  // Manual wiring using method invocation
//        return person;
//    }

    @Bean
    Person person(Vehicle vehicle) {    // Manual wiring using method parameter
        Person person = new Person();
        person.setName("Rahul Kunainta");
        person.setVehicle(vehicle);
        return person;
    }






}