package com.chat.message.service;

import com.chat.message.entity.Status;
import com.chat.message.entity.User;
import com.chat.message.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository repository;

    public User saveUser(User user) {
        user.setStatus(Status.ONLINE);
        return repository.save(user);
    }

    public User registerUser(User user) {
        if (repository.existsById(user.getNickName())) {
            throw new RuntimeException("Nickname already exists");
        }
        // Check email uniqueness could be here too
        user.setStatus(Status.ONLINE);
        return repository.save(user);
    }

    public User loginUser(String nickName, String password) {
        User user = repository.findById(nickName)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Invalid password");
        }
        user.setStatus(Status.ONLINE);
        return repository.save(user);
    }

    public void disconnect(User user) {
        var storedUser = repository.findById(user.getNickName()).orElse(null);
        if (storedUser != null) {
            storedUser.setStatus(Status.OFFLINE);
            repository.save(storedUser);
        }
    }

    public List<User> findConnectedUsers() {
        return repository.findAllByStatus(Status.ONLINE);
    }

    public java.util.Optional<User> findById(String nickName) {
        return repository.findById(nickName);
    }

    public void addFriend(String userId, String friendId) {
        User user = repository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        if (user.getFriendIds() == null) {
            user.setFriendIds(new java.util.ArrayList<>());
        }
        if (!user.getFriendIds().contains(friendId)) {
            user.getFriendIds().add(friendId);
            repository.save(user);
        }
    }
}
