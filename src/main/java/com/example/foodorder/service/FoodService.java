package com.example.foodorder.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.foodorder.model.Food;
import com.example.foodorder.repository.FoodRepository;

@Service
public class FoodService {

    
    @Autowired
    private FoodRepository repo;

    public List<Food> getAllFoods() {
        return repo.findAll();
    }

    public Food addFood(Food food) {
        return repo.save(food);
    }

    public void deleteFood(Long id) {
        repo.deleteById(id);
    }
}