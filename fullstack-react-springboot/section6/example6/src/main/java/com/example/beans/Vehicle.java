package com.example.beans;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;


@Component
public class  Vehicle {

    private String name;

//    @Autowired(required = false) // tels to the program if there is no engine being then do not make an error just run the code
//    @Autowired   // by default true
    private final Engine engine;

    public Engine getEngine() {
        return engine;
    }

//    @Autowired
//    public void setEngine(Engine engine) {
//        this.engine = engine;
//    }


    @Autowired
    public Vehicle(Engine engine) {
        System.out.println("Vehicle bean created by the Spring");
        this.engine = engine;
    }

    //    public Vehicle() {
//        System.out.println("Vehicle constructor");
//    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void sayHello(){
        System.out.println("Printing Hello from Component Vehicle Bean");
    }

    @Override
    public String toString() {
        return "Vehicle{" +
                "name='" + name + '\'' +
                '}';
    }

    @PostConstruct
    public void initialize(){
        this.name="Polo";
    }


}
