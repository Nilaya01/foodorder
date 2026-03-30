package com.example.foodorder.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.foodorder.model.Food;

public interface FoodRepository extends JpaRepository<Food, Long> {
}