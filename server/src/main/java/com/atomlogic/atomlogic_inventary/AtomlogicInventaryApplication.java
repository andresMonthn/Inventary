package com.atomlogic.atomlogic_inventary;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class AtomlogicInventaryApplication { // ← "l" minúscula
    public static void main(String[] args) {
        SpringApplication.run(AtomlogicInventaryApplication.class, args);
        int conter = 1;
        while (conter <= 10) {
            System.out.println(conter);
            conter++;
        }
    }
}


