package com.example.foodorder.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.foodorder.model.Food;
import com.example.foodorder.service.FoodService;

@RestController
@CrossOrigin
@RequestMapping("/food")
public class FoodController {

    @Autowired
    private FoodService service;

    @GetMapping("/all")
    public List<Food> getFoods() {
        return service.getAllFoods();
    }

    @PostMapping("/add")
    public Food addFood(@RequestBody Food food) {
        return service.addFood(food);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteFood(@PathVariable Long id) {
        service.deleteFood(id);
        return "Deleted Successfully";
    }
}