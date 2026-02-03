package com.chat.message.entity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Document
public class FriendRequest {
    @Id
    private String id;
    private String senderId;
    private String receiverId;
    private RequestStatus status;
    private LocalDateTime createdAt;
}
