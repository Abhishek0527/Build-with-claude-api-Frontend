import { useState } from "react";

const ChatBot = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

    const [systemPrompt, setSystemPrompt] = useState("");


  const sendMessage = async () => {
    const newMessage = [...messages, { role: "user", content: input }];

    const res = await fetch("/chat", {
      method: "POST",
      headers: {
        "content-Type": "application/json",
      },
      body: JSON.stringify({ messages: newMessage, system: systemPrompt }),
    });

    const data = await res.json();

    setMessages([...newMessage, { role: "assistant", content: data.reply }]);

    setInput("");
  };
  return (
    <div>
      {messages.map((msg, index) => (
        <p key={index}>
          <strong>{msg.role}</strong>
          {msg.content}
        </p>
      ))}
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="write your message"
      />
      <input
        type="text"
        value={systemPrompt}
        onChange={(e) => setSystemPrompt(e.target.value)}
        placeholder="Tell your role"
      />

      <button onClick={sendMessage}>Search</button>
    </div>
  );
};

export default ChatBot;
