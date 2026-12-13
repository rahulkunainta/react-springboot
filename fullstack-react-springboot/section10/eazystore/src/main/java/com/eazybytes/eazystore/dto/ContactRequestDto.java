package com.eazybytes.eazystore.dto;

import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class ContactRequestDto {

    private String name;
    private String email;
    private String mobileNumber;
    private String message;

}
