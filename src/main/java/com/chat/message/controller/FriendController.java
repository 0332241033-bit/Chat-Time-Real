package com.chat.message.controller;

import com.chat.message.entity.FriendRequest;
import com.chat.message.service.FriendService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
@RequiredArgsConstructor
@RequestMapping("/friends")
public class FriendController {

    private final FriendService friendService;

    @PostMapping("/request")
    public ResponseEntity<Void> sendFriendRequest(@RequestParam String senderId, @RequestParam String receiverId) {
        friendService.sendFriendRequest(senderId, receiverId);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/accept/{requestId}")
    public ResponseEntity<Void> acceptFriendRequest(@PathVariable String requestId) {
        friendService.acceptFriendRequest(requestId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/requests/{userId}")
    public ResponseEntity<List<FriendRequest>> getPendingRequests(@PathVariable String userId) {
        return ResponseEntity.ok(friendService.getPendingRequests(userId));
    }

    @GetMapping("/{userId}/list")
    public ResponseEntity<List<com.chat.message.entity.User>> getFriendList(@PathVariable String userId) {
        return ResponseEntity.ok(friendService.getFriends(userId));
    }
}
