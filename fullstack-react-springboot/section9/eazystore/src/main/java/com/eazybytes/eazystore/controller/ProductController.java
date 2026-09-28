package com.eazybytes.eazystore.controller;


import com.eazybytes.eazystore.dto.ProductDto;
import com.eazybytes.eazystore.entity.Product;
import com.eazybytes.eazystore.repository.ProductRepository;
import com.eazybytes.eazystore.service.IProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;


@RestController
@RequestMapping ("api/v1/products")
@RequiredArgsConstructor
//@CrossOrigin(origins = "http:/localhost:5173")   // option 1 to resolve CORS(Cross origin Resource Sharing)-Error
public class ProductController {

//    private final ProductRepository productRepository;
    private final IProductService iProductService;

//    @Autowired  // optional because  I have single constructor in this class
//    public ProductController(ProductRepository productRepository) {
//        this.productRepository = productRepository;
//    }

    @GetMapping
//    public String GetProducts() {
    public List<ProductDto> GetProducts() {   // DTO Pattern
        System.out.println("Get Product");

//        List<Product> productList = productRepository.findAll();
        List<ProductDto> productList = iProductService.getProducts();

//        return "Here are Your Products";
        return productList;

        // MySql, Oracle, Postgres we can use these as a database
        // H2 DB : It is an in memory database. Speciality of this
        // database we don't need to download or setup any kind of
        // software or tool just we have to simply add a dependency
        // inside our SpringBoot application and behind the scenes
        // It is going to create an in-memory database, and inside
        // this in-memory database we can store all the data.
        // This Should be used only during the development and testing phases.
    }


}
