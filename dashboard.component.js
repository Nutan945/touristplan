import React, { Component } from "react";

export default class Samp extends Component {
  constructor(props) {
    super(props);
    this.state = {
      sentence: "",
      chats: [],
    };
  }

  handleChange = (e) => {
    this.setState({ sentence: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();

    const text = this.state.sentence.trim();

    if (!text) {
      alert("⚠️ Please enter your travel plan!");
      return;
    }

    const lower = text.toLowerCase();

    // Extract destination
    const destinationMatch = lower.match(/go to ([a-zA-Z\s]+)/);
    const destination = destinationMatch
      ? destinationMatch[1].trim()
      : "Not Found";

    // Extract budget
    const budgetMatch = lower.match(/budget (\d+)/);
    const budget = budgetMatch ? budgetMatch[1] : "0";

    // Extract date
    const dateMatch = lower.match(/on ([0-9]{1,2}\s?[a-zA-Z]+)/);
    const date = dateMatch ? dateMatch[1] : "Not Mentioned";

    const aiReply = `
✈️ Travel Details

📍 Destination: ${destination}
📅 Date: ${date}
💰 Budget: ₹${budget}

Finding best plans for you...
    `;

    const newChats = [
      ...this.state.chats,
      { type: "user", text },
      { type: "ai", text: aiReply },
    ];

    this.setState(
      {
        chats: newChats,
        sentence: "",
      },
      () => {
        // ✅ Redirect after showing reply
        setTimeout(() => {
          window.location.href = `/demopage.html?destination=${encodeURIComponent(
            destination
          )}&budget=${budget}`;
        }, 1500); // 1.5 sec delay
      }
    );
  };

  render() {
    return (
      <div style={styles.page}>

        {/* Header */}
        <div style={styles.header}>
          🤖 AI Travel Planner
        </div>

        {/* Chat Area */}
        <div style={styles.chatBox}>
          {this.state.chats.length === 0 && (
            <div style={styles.welcome}>
              👋 Hi! Tell me your travel plan.
            </div>
          )}

          {this.state.chats.map((chat, index) => (
            <div
              key={index}
              style={
                chat.type === "user"
                  ? styles.userMsg
                  : styles.aiMsg
              }
            >
              {chat.text}
            </div>
          ))}
        </div>

        {/* Input Area */}
        <form onSubmit={this.handleSubmit} style={styles.inputBox}>
          <textarea
            value={this.state.sentence}
            onChange={this.handleChange}
            placeholder="I want to go to Mumbai on 20 March and budget 5000"
            style={styles.textarea}
          />

          <button type="submit" style={styles.sendBtn}>
            ➤
          </button>
        </form>

        {/* Train Button */}
        <div style={styles.bottomBtn}>
          <a href="/travel" style={styles.trainBtn}>
            🚆 Do want find train
          </a>
        </div>

      </div>
    );
  }
}

/* ================= STYLES ================= */

const styles = {
  page: {
    height: "100vh",
    backgroundColor: "#343541",
    display: "flex",
    flexDirection: "column",
    fontFamily: "Arial",
  },

  header: {
    padding: "15px",
    textAlign: "center",
    color: "white",
    background: "#202123",
    fontSize: "20px",
    fontWeight: "bold",
  },

  chatBox: {
    flex: 1,
    padding: "20px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
  },

  welcome: {
    textAlign: "center",
    color: "#aaa",
    marginTop: "50px",
  },

  userMsg: {
    alignSelf: "flex-end",
    background: "#0b93f6",
    color: "white",
    padding: "12px",
    borderRadius: "12px",
    marginBottom: "10px",
    maxWidth: "70%",
    whiteSpace: "pre-wrap",
  },

  aiMsg: {
    alignSelf: "flex-start",
    background: "#444654",
    color: "white",
    padding: "12px",
    borderRadius: "12px",
    marginBottom: "10px",
    maxWidth: "70%",
    whiteSpace: "pre-wrap",
  },

  inputBox: {
    display: "flex",
    padding: "15px",
    background: "#202123",
  },

  textarea: {
    flex: 1,
    resize: "none",
    borderRadius: "8px",
    border: "none",
    padding: "12px",
    fontSize: "15px",
    outline: "none",
    height: "50px",
  },

  sendBtn: {
    marginLeft: "10px",
    background: "#0b93f6",
    border: "none",
    color: "white",
    fontSize: "20px",
    padding: "0 22px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  bottomBtn: {
    textAlign: "center",
    padding: "10px",
    background: "#202123",
  },

  trainBtn: {
    textDecoration: "none",
    color: "white",
    background: "#0b93f6",
    padding: "10px 20px",
    borderRadius: "8px",
    display: "inline-block",
  },
};
