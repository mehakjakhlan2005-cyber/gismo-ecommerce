package com.example.productcatalog.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.CrossOrigin;

import com.example.productcatalog.entity.Product;
import com.example.productcatalog.service.ProductService;

@CrossOrigin(origins = "http://localhost:5174")

@RestController
public class ProductController {

    @Autowired
    private ProductService productService;

    // Get all products
    @GetMapping("/products")
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    // Get product by ID
    @GetMapping("/products/{id}")
    public Product getProductById(@PathVariable Integer id) {
        return productService.getProductById(id);
    }

    // Add new product
    @PostMapping("/products")
    public Product addProduct(@RequestBody Product product) {
        return productService.addProduct(product);
    }
    
    @PutMapping("/products/{id}")
    public Product updateProduct(@PathVariable Integer id,
                                 @RequestBody Product product) {

        return productService.updateProduct(id, product);
    }
    
    @DeleteMapping("/products/{id}")
    public String deleteProduct(@PathVariable Integer id) {

        productService.deleteProduct(id);
        return "Product Deleted Successfully";
    }
    
    @GetMapping("/products/search")
    public List<Product> searchProducts(@RequestParam String keyword) {

        return productService.searchProducts(keyword);
    }
    
    @GetMapping("/products/category/{category}")
    public List<Product> getProductsByCategory(@PathVariable String category) {

        return productService.getProductsByCategory(category);
    }

}

