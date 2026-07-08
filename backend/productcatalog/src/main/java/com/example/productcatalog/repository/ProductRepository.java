package com.example.productcatalog.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.productcatalog.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Integer> {

    List<Product> findByNameContainingIgnoreCase(String keyword);
    List<Product> findByCategoryIgnoreCase(String category);
}