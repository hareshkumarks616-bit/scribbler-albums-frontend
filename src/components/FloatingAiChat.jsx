import React, { useState, useRef } from 'react';

const API_URL = process.env.REACT_APP_API_URL || 'https://scribbler-albums.onrender.com';

export default function FloatingAiChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hi! Ask me anything or tap the mic to talk.' }
  ]);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceReply, setVoiceReply] = useState(true);
  const recognitionRef = useRef(null);

  const speakText = (text) => {
    if (!voiceReply || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const sendMessage = async (textToSend) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: query }]);
    setInput('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/api/v1/ai/ask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ question: query })
      });

      const data = await res.json();
      const reply = data.answer || data.response || data.message || 'I could not get a response.';
      setMessages((prev) => [...prev, { role: 'ai', text: reply }]);
      speakText(reply);
    } catch {
      const errMsg = 'Could not reach the AI server. Please make sure you are logged in.';
      setMessages((prev) => [...prev, { role: 'ai', text: errMsg }]);
    } finally {
      setLoading(false);
    }
  };

  const toggleMic = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Voice input is supported in Chrome and Edge.');
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      sendMessage(transcript);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1300, fontFamily: 'sans-serif' }}>
      {open && (
        <div style={{
          width: 340, height: 460, background: '#fff', borderRadius: 12,
          boxShadow: '0 8px 30px rgba(0,0,0,0.2)', display: 'flex',
          flexDirection: 'column', overflow: 'hidden', marginBottom: 12
        }}>
          {/* Header */}
          <div style={{
            background: '#1677ff', color: '#fff', padding: '12px 16px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <strong>AI Assistant</strong>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                onClick={() => setVoiceReply(!voiceReply)}
                style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}
                title="Toggle voice reply"
              >
                {voiceReply ? '🔊' : '🔇'}
              </button>
              <button
                onClick={() => setOpen(false)}
                style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', fontSize: 16 }}
              >
                ✕
              </button>
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, padding: 12, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                background: m.role === 'user' ? '#1677ff' : '#f0f2f5',
                color: m.role === 'user' ? '#fff' : '#111',
                padding: '8px 12px', borderRadius: 10, maxWidth: '80%', fontSize: 14
              }}>
                {m.text}
              </div>
            ))}
            {loading && <div style={{ fontSize: 12, color: '#888' }}>Thinking...</div>}
          </div>

          {/* Input Bar */}
          <div style={{ display: 'flex', padding: 8, borderTop: '1px solid #eee', gap: 6 }}>
            <button
              onClick={toggleMic}
              style={{
                background: listening ? '#ff4d4f' : '#f0f2f5', color: listening ? '#fff' : '#111',
                border: 'none', borderRadius: 8, padding: '0 10px', cursor: 'pointer'
              }}
              title="Speak"
            >
              🎤
            </button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type or speak..."
              style={{ flex: 1, border: '1px solid #ddd', borderRadius: 8, padding: '8px 10px', outline: 'none' }}
            />
            <button
              onClick={() => sendMessage()}
              disabled={loading}
              style={{
                background: '#1677ff', color: '#fff', border: 'none',
                borderRadius: 8, padding: '0 14px', cursor: 'pointer'
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: 56, height: 56, borderRadius: '50%', background: '#1677ff',
          color: '#fff', border: 'none', fontSize: 24, cursor: 'pointer',
          boxShadow: '0 4px 14px rgba(0,0,0,0.25)', float: 'right'
        }}
        title="Open AI Chat"
      >
        💬
      </button>
    </div>
  );
}