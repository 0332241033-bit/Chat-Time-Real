package com.chat.message.service;

import com.chat.message.entity.FriendRequest;
import com.chat.message.entity.RequestStatus;
import com.chat.message.entity.User;
import com.chat.message.repository.FriendRequestRepository;
// import com.chat.message.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class FriendService {

    private final FriendRequestRepository friendRequestRepository;
    private final UserService userService;

    public void sendFriendRequest(String senderId, String receiverId) {
        // Validation: Check if users exist, simplified for now
        if (friendRequestRepository.findBySenderIdAndReceiverId(senderId, receiverId).isPresent()) {
            throw new RuntimeException("Request already sent");
        }
        // Also check if they are already friends

        FriendRequest request = FriendRequest.builder()
                .senderId(senderId)
                .receiverId(receiverId)
                .status(RequestStatus.PENDING)
                .createdAt(LocalDateTime.now())
                .build();
        friendRequestRepository.save(request);
    }

    public void acceptFriendRequest(String requestId) {
        FriendRequest request = friendRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        request.setStatus(RequestStatus.ACCEPTED);
        friendRequestRepository.save(request);

        userService.addFriend(request.getSenderId(), request.getReceiverId());
        userService.addFriend(request.getReceiverId(), request.getSenderId());
    }

    public List<FriendRequest> getPendingRequests(String receiverId) {
        return friendRequestRepository.findByReceiverIdAndStatus(receiverId, RequestStatus.PENDING);
    }

    public List<User> getFriends(String userId) {
        User user = userService.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        List<String> friendIds = user.getFriendIds();
        if (friendIds == null) return List.of();
        
        // This is inefficient (N queries), but fine for MVP
        List<User> friends = new java.util.ArrayList<>();
        for (String fid : friendIds) {
            userService.findById(fid).ifPresent(friends::add);
        }
        return friends;
    }
}
