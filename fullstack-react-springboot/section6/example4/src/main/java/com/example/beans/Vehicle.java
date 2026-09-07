package com.example.beans;

import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Component;

@Component(value= "vehicle")
public class  Vehicle {

    private String name;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void sayHello(){
        System.out.println("Printing Hello from Component Vehicle Bean");
    }

    @PostConstruct
    public void initializer(){
        this.name = "initializer";

    }
}
