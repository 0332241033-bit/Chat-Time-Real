package com.chat.message.entity;

import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Getter
@Setter
@Document
public class User {
    @Id
    private String nickName;
    private String fullName;
    private String email;
    private String password; // In production, this should be Hashed!
    private Status status;
    private java.util.List<String> friendIds = new java.util.ArrayList<>();
}
