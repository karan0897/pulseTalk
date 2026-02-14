import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode }from "jwt-decode"; // correct import
import { io } from "socket.io-client";
import "./chat.css";

// Connect to backend Socket.io
const socket = io("http://localhost:5001");

function Chat() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [typingUser, setTypingUser] = useState("");
  const [onlineUsers, setOnlineUsers] = useState([]);
  const messagesEndRef = useRef(null);

  const token = localStorage.getItem("token");
  const decoded = token ? jwtDecode(token) : null;
  const currentUserId = decoded?.id;
  const currentUserName = decoded?.name;

  // 🔒 Check login
  useEffect(() => { 
    if (!token) navigate("/"); 
  }, [token, navigate]);

  // 📥 Load messages from backend
  useEffect(() => {
    const loadMessages = async () => {
      try {
        const res = await fetch("http://localhost:5001/api/messages", {
          headers: { Authorization: token }
        });
        const data = await res.json();
        setMessages(data);
      } catch (err) {
        console.log("Error loading messages:", err);
      }
    };
    if (token) loadMessages();
  }, [token]);

  // 🔽 Socket.io: receive messages & typing
  useEffect(() => {
    if (!currentUserId) return;

    socket.emit("join", currentUserId);

    socket.on("receive-message", (msg) => setMessages(prev => [...prev, msg]));
    socket.on("typing", (user) => { 
      if (user !== currentUserName) setTypingUser(user); 
      setTimeout(() => setTypingUser(""), 1000); 
    });
    socket.on("online-users", (users) => setOnlineUsers(users));

    return () => { 
      socket.off("receive-message"); 
      socket.off("typing"); 
      socket.off("online-users"); 
    };
  }, [currentUserId, currentUserName]);

  // 📤 Send message
  const handleSend = () => {
    if (!text) return;
    const msg = { sender: { _id: currentUserId, name: currentUserName, avatar: "" }, text };
    socket.emit("send-message", msg);
    setMessages(prev => [...prev, msg]);
    setText("");
  };

  // 🔽 Typing indicator
  const handleTyping = (e) => { 
    setText(e.target.value); 
    socket.emit("typing", currentUserName); 
  };

  // 🔽 Auto scroll
  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  // 🔒 Logout
  const handleLogout = () => { 
    localStorage.removeItem("token"); 
    navigate("/"); 
  };

  return (
    <div className="chat-container">
      {/* Header */}
      <div className="chat-header">
        <h2>PulseTalk 💬</h2>
        <div>
          Online: {onlineUsers.includes(currentUserId) ? `You + ${onlineUsers.length - 1}` : onlineUsers.length} users
        </div>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>

      {/* Messages */}
      <div className="chat-box">
        {messages.map((msg, i) => {
          const isMyMessage = msg.sender?._id === currentUserId;
          return (
            <div key={i} className={`message-row ${isMyMessage ? "right" : "left"}`}>
              {!isMyMessage && msg.sender?.avatar && <img src={msg.sender.avatar} alt="avatar" className="avatar" />}
              <div className="message-bubble">
                {!isMyMessage && <div className="sender-name">{msg.sender?.name}</div>}
                {msg.text}
              </div>
            </div>
          );
        })}
        {typingUser && <div className="typing-indicator">{typingUser} is typing...</div>}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="chat-input-area">
        <input type="text" value={text} onChange={handleTyping} placeholder="Type a message..." />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

export default Chat;
