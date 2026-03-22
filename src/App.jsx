// UPDATED — NEW GAME button always visible
import { useState, useRef, useEffect } from "react";
import KB, { findAnswer } from "./data/knowledge-base.js";


const STARTERS = [
  { icon: "🔫", text: "What's the best gun in PUBG?" },
  { icon: "🏝️", text: "Where should I drop in Erangel?" },
  { icon: "🛡️", text: "How do I use Gloo Wall properly?" },
  { icon: "👤", text: "Which Free Fire character is best?" },
  { icon: "🎯", text: "How do I control AKM recoil?" },
  { icon: "🏆", text: "How do I rank up in ranked mode?" },
];

const BADGES = ["CHICKEN DINNER 🍗", "SQUAD WIPE 💀", "BOOYAH! 🏆", "ACE ⚡", "LEGENDARY 👑"];

// ─── TYPING EFFECT ────────────────────────────────────────────────────────────
function useTypingEffect(text, speed = 8) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!text) return;
    setDisplayed("");
    setDone(false);
    let i = 0;
    ref.current = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(ref.current);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(ref.current);
  }, [text]);

  return { displayed, done };
}

// ─── ANIMATED BG ─────────────────────────────────────────────────────────────
function Background() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(135deg, #08080f 0%, #0d0818 40%, #080d08 70%, #180808 100%)"
      }} />
      <div style={{
        position: "absolute", inset: 0, opacity: 0.045,
        backgroundImage: "linear-gradient(rgba(255,100,0,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,100,0,0.8) 1px, transparent 1px)",
        backgroundSize: "55px 55px"
      }} />
      <div style={{
        position: "absolute", top: "10%", left: "5%", width: 500, height: 500,
        borderRadius: "50%", opacity: 0.055,
        background: "radial-gradient(circle, #ff6200 0%, transparent 65%)",
        animation: "glow 5s ease-in-out infinite"
      }} />
      <div style={{
        position: "absolute", bottom: "15%", right: "5%", width: 400, height: 400,
        borderRadius: "50%", opacity: 0.04,
        background: "radial-gradient(circle, #00ffaa 0%, transparent 65%)",
        animation: "glow 7s ease-in-out infinite 2s"
      }} />
    </div>
  );
}

// ─── BOT MESSAGE with typing effect ─────────────────────────────────────────
function BotMessage({ text, badge, isLatest }) {
  const { displayed, done } = useTypingEffect(isLatest ? text : null, 6);
  const shown = isLatest ? displayed : text;

  return (
    <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: 22, animation: "slideUp 0.35s ease" }}>
      <div style={{
        width: 38, height: 38, borderRadius: 10, flexShrink: 0,
        background: "linear-gradient(135deg, #ff6200, #cc0044)",
        display: "flex", alignItems: "center", justifyContent: "center",
        marginRight: 11, marginTop: 2,
        boxShadow: "0 0 20px rgba(255,98,0,0.45)",
        fontFamily: "'Barlow Condensed', sans-serif",
        fontWeight: 900, fontSize: 13, color: "#fff", letterSpacing: 1,
        flexShrink: 0
      }}>DZ</div>

      <div style={{ maxWidth: "78%", minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <span style={{
            color: "#ff6200", fontSize: 11, fontWeight: 900,
            fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.12em"
          }}>DROPZONE AI</span>
          <span style={{
            background: "linear-gradient(90deg, #ff6200, #cc0044)",
            color: "#fff", fontSize: 9, fontWeight: 900,
            padding: "2px 8px", borderRadius: 3,
            fontFamily: "'Barlow Condensed', sans-serif",
            letterSpacing: "0.1em",
            boxShadow: "0 0 8px rgba(255,98,0,0.4)"
          }}>{badge}</span>
        </div>
        <div style={{
          background: "rgba(255,255,255,0.038)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "4px 16px 16px 16px",
          padding: "13px 16px",
          color: "#ddeedd",
          fontSize: 13.5, lineHeight: 1.7,
          fontFamily: "'Barlow', sans-serif",
          whiteSpace: "pre-wrap",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)"
        }}>
          {shown}
          {isLatest && !done && (
            <span style={{
              display: "inline-block", width: 2, height: 14,
              background: "#ff6200", marginLeft: 2,
              animation: "blink 0.7s steps(1) infinite",
              verticalAlign: "middle"
            }} />
          )}
        </div>
      </div>
    </div>
  );
}

// ─── USER MESSAGE ─────────────────────────────────────────────────────────────
function UserMessage({ text }) {
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 22, animation: "slideUp 0.3s ease" }}>
      <div style={{
        maxWidth: "72%",
        background: "linear-gradient(135deg, rgba(255,98,0,0.18), rgba(204,0,68,0.12))",
        border: "1px solid rgba(255,98,0,0.35)",
        borderRadius: "16px 4px 16px 16px",
        padding: "12px 16px",
        color: "#ffddcc",
        fontSize: 13.5, lineHeight: 1.65,
        fontFamily: "'Barlow', sans-serif",
        boxShadow: "0 0 20px rgba(255,98,0,0.08)"
      }}>{text}</div>
      <div style={{
        width: 38, height: 38, borderRadius: 10, flexShrink: 0,
        background: "rgba(255,98,0,0.12)",
        border: "1px solid rgba(255,98,0,0.25)",
        display: "flex", alignItems: "center", justifyContent: "center",
        marginLeft: 11, marginTop: 2, fontSize: 17, flexShrink: 0
      }}>🎮</div>
    </div>
  );
}

// ─── THINKING ────────────────────────────────────────────────────────────────
function Thinking() {
  return (
    <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: 22 }}>
      <div style={{
        width: 38, height: 38, borderRadius: 10, flexShrink: 0,
        background: "linear-gradient(135deg, #ff6200, #cc0044)",
        display: "flex", alignItems: "center", justifyContent: "center",
        marginRight: 11, boxShadow: "0 0 20px rgba(255,98,0,0.4)",
        fontFamily: "'Barlow Condensed', sans-serif",
        fontWeight: 900, fontSize: 13, color: "#fff"
      }}>DZ</div>
      <div style={{
        background: "rgba(255,255,255,0.038)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "4px 16px 16px 16px",
        padding: "14px 18px",
        display: "flex", alignItems: "center", gap: 6
      }}>
        <span style={{
          color: "#ff6200", fontSize: 11, fontWeight: 700,
          fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.1em", marginRight: 4
        }}>SCANNING DATABASE</span>
        {[0,1,2].map(i => (
          <div key={i} style={{
            width: 7, height: 7, borderRadius: "50%", background: "#ff6200",
            boxShadow: "0 0 6px #ff6200",
            animation: "bounce 0.8s ease-in-out infinite",
            animationDelay: `${i * 0.13}s`
          }} />
        ))}
      </div>
    </div>
  );
}

// ─── EMPTY STATE ─────────────────────────────────────────────────────────────
function EmptyState({ onPick }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", height: "100%",
      padding: "32px 20px", textAlign: "center",
      animation: "fadeIn 0.7s ease"
    }}>
      <div style={{ position: "relative", marginBottom: 28 }}>
        <div style={{
          width: 90, height: 90, borderRadius: 22, margin: "0 auto 18px",
          background: "linear-gradient(135deg, #ff6200 0%, #cc0044 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 42,
          boxShadow: "0 0 50px rgba(255,98,0,0.5), 0 0 100px rgba(255,98,0,0.2)"
        }}>🎯</div>
        <div style={{
          position: "absolute", inset: -8, borderRadius: 30,
          border: "1px solid rgba(255,98,0,0.2)",
          animation: "ring 2s ease-in-out infinite"
        }} />
      </div>

      <h2 style={{
        fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
        fontSize: 38, letterSpacing: "0.06em", color: "#fff",
        textTransform: "uppercase", margin: "0 0 8px",
        textShadow: "0 0 40px rgba(255,98,0,0.6)"
      }}>READY TO DROP?</h2>
      <p style={{
        color: "rgba(255,255,255,0.38)", fontSize: 14, marginBottom: 30,
        fontFamily: "'Barlow', sans-serif", maxWidth: 320, lineHeight: 1.6
      }}>
        Your local PUBG & Free Fire coach. No internet needed — just ask.
      </p>

      {/* Stats */}
      <div style={{
        display: "flex", gap: 0,
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12, overflow: "hidden", marginBottom: 30
      }}>
        {[
          { v: "100%", l: "OFFLINE" },
          { v: "30+", l: "WEAPONS" },
          { v: "9+", l: "MAPS" },
          { v: "2", l: "GAMES" },
        ].map((s, i) => (
          <div key={i} style={{
            padding: "12px 18px", textAlign: "center",
            borderRight: i < 3 ? "1px solid rgba(255,255,255,0.07)" : "none",
            background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent"
          }}>
            <div style={{
              color: "#ff6200", fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 900, fontSize: 20
            }}>{s.v}</div>
            <div style={{
              color: "rgba(255,255,255,0.28)", fontSize: 9,
              fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.12em"
            }}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Starters */}
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9,
        width: "100%", maxWidth: 500
      }}>
        {STARTERS.map((s, i) => (
          <button key={i} onClick={() => onPick(s.text)}
            style={{
              display: "flex", alignItems: "center", gap: 10,
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 12, padding: "11px 14px",
              color: "rgba(255,255,255,0.65)", fontSize: 13,
              fontFamily: "'Barlow', sans-serif",
              cursor: "pointer", textAlign: "left",
              transition: "all 0.18s"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "rgba(255,98,0,0.45)";
              e.currentTarget.style.background = "rgba(255,98,0,0.07)";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
              e.currentTarget.style.background = "rgba(255,255,255,0.03)";
              e.currentTarget.style.color = "rgba(255,255,255,0.65)";
            }}>
            <span style={{ fontSize: 19, flexShrink: 0 }}>{s.icon}</span>
            <span style={{ lineHeight: 1.4 }}>{s.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [messages, setMessages] = useState([]);   // {role, text, badge}
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [latestBot, setLatestBot] = useState(null);
  const bottomRef = useRef(null);
  const taRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, thinking]);

  useEffect(() => {
    if (taRef.current) {
      taRef.current.style.height = "auto";
      taRef.current.style.height = Math.min(taRef.current.scrollHeight, 120) + "px";
    }
  }, [input]);

  const send = (text) => {
    const q = (text || input).trim();
    if (!q || thinking) return;
    setInput("");

    // Add user message
    const userMsg = { role: "user", text: q };
    setMessages(prev => [...prev, userMsg]);
    setThinking(true);

    // Simulate "thinking" delay (600-900ms feels natural)
    setTimeout(() => {
      const match = findAnswer(q);
      const badge = BADGES[Math.floor(Math.random() * BADGES.length)];

      let responseText;
      if (match) {
        responseText = match.response;
      } else {
        responseText = `Hmm, I don't have specific data on that yet! 🤔

Try asking me about:
🔫 Weapons: M416, AKM, Kar98k, AWM, M1887, MP40, Groza, Vector...
🗺️ Maps: Erangel, Miramar, Sanhok, Bermuda, Kalahari, Karakin...
👤 Characters: DJ Alok, Jai, Kelly, Moco
🧠 Strategy: Recoil, final circle, landing spots, ranked tips, squad play

Type "help" to see everything I know! 🎯`;
      }

      const botMsg = { role: "bot", text: responseText, badge, id: Date.now() };
      setMessages(prev => [...prev, botMsg]);
      setLatestBot(botMsg.id);
      setThinking(false);
    }, 600 + Math.random() * 300);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;700;900&family=Barlow:wght@400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { height: 100%; background: #08080f; }
        @keyframes glow { 0%,100%{opacity:.04} 50%{opacity:.08} }
        @keyframes ring { 0%,100%{opacity:.2;transform:scale(1)} 50%{opacity:.05;transform:scale(1.05)} }
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        @keyframes slideUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: rgba(255,98,0,0.3); border-radius: 2px; }
        textarea { resize: none; outline: none; background: transparent; border: none; }
        textarea::placeholder { color: rgba(255,255,255,0.22); font-style: italic; font-family: 'Barlow', sans-serif; }
      `}</style>

      <Background />

      <div style={{
        position: "relative", zIndex: 1,
        height: "100vh", maxWidth: 780,
        margin: "0 auto",
        display: "flex", flexDirection: "column"
      }}>

        {/* ── HEADER ── */}
        <header style={{
          height: 62, flexShrink: 0,
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(8,8,15,0.85)",
          backdropFilter: "blur(24px)",
          padding: "0 20px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          position: "sticky", top: 0, zIndex: 10
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 11,
              background: "linear-gradient(135deg, #ff6200, #cc0044)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 19, boxShadow: "0 0 24px rgba(255,98,0,0.45)"
            }}>🎯</div>
            <div>
              <div style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 900, fontSize: 23,
                letterSpacing: "0.09em", color: "#fff",
                textTransform: "uppercase",
                textShadow: "0 0 24px rgba(255,98,0,0.5)"
              }}>
                DROP<span style={{
                  background: "linear-gradient(90deg, #ff6200, #cc0044)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
                }}>ZONE</span> AI
              </div>
              <div style={{
                color: "rgba(255,255,255,0.28)", fontSize: 10,
                fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.16em"
              }}>PUBG · FREE FIRE COACH · OFFLINE</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>

            {/* LIVE dot */}
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{
                width: 8, height: 8, borderRadius: "50%", background: "#00ff88",
                boxShadow: "0 0 8px #00ff88", animation: "pulse 2s infinite"
              }} />
              <span style={{
                color: "#00ff88", fontSize: 11,
                fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.1em"
              }}>ONLINE</span>
            </div>

            {/* BACK ARROW — visible only during chat */}
            {messages.length > 0 && (
              <button
                onClick={() => { setMessages([]); setThinking(false); setInput(""); setLatestBot(null); }}
                title="Back to Home"
                style={{
                  width: 36, height: 36, borderRadius: 9,
                  background: "rgba(255,98,0,0.12)",
                  border: "1px solid rgba(255,98,0,0.4)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", transition: "all 0.2s", flexShrink: 0
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "rgba(255,98,0,0.25)";
                  e.currentTarget.style.transform = "translateX(-2px)";
                  e.currentTarget.style.boxShadow = "0 0 12px rgba(255,98,0,0.3)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "rgba(255,98,0,0.12)";
                  e.currentTarget.style.transform = "translateX(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 3L5 8L10 13" stroke="#ff6200" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            )}

            {/* NEW GAME — always visible, always orange */}
            <button
              onClick={() => { setMessages([]); setThinking(false); setInput(""); setLatestBot(null); }}
              style={{
                color: "#ff6200", fontSize: 11, background: "none",
                border: "1px solid rgba(255,98,0,0.45)",
                borderRadius: 7, padding: "5px 13px", cursor: "pointer",
                fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.09em",
                transition: "all 0.18s", fontWeight: 700
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "rgba(255,98,0,0.1)";
                e.currentTarget.style.borderColor = "#ff6200";
                e.currentTarget.style.boxShadow = "0 0 12px rgba(255,98,0,0.2)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "none";
                e.currentTarget.style.borderColor = "rgba(255,98,0,0.45)";
                e.currentTarget.style.boxShadow = "none";
              }}>
              NEW GAME
            </button>

          </div>
        </header>

        {/* ── MESSAGES ── */}
        <main style={{ flex: 1, overflowY: "auto", padding: "20px 20px 8px" }}>
          {messages.length === 0 && !thinking && <EmptyState onPick={send} />}

          {messages.map((m, i) =>
            m.role === "user"
              ? <UserMessage key={i} text={m.text} />
              : <BotMessage
                  key={m.id || i}
                  text={m.text}
                  badge={m.badge}
                  isLatest={m.id === latestBot}
                />
          )}

          {thinking && <Thinking />}
          <div ref={bottomRef} />
        </main>

        {/* ── INPUT ── */}
        <footer style={{
          flexShrink: 0,
          padding: "14px 20px 18px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(8,8,15,0.92)",
          backdropFilter: "blur(24px)"
        }}>
          <div style={{
            display: "flex", alignItems: "flex-end", gap: 10,
            background: "rgba(255,255,255,0.04)",
            border: `1px solid ${input ? "rgba(255,98,0,0.45)" : "rgba(255,255,255,0.08)"}`,
            borderRadius: 16, padding: "11px 13px",
            boxShadow: input ? "0 0 24px rgba(255,98,0,0.07)" : "none",
            transition: "all 0.2s"
          }}>
            <textarea
              ref={taRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
              placeholder="Ask about weapons, maps, strategies..."
              rows={1} disabled={thinking}
              style={{
                flex: 1, color: "#fff", fontSize: 14, lineHeight: 1.6,
                minHeight: 22, maxHeight: 120,
                fontFamily: "'Barlow', sans-serif"
              }}
            />
            <button
              onClick={() => send()}
              disabled={!input.trim() || thinking}
              style={{
                width: 40, height: 40, borderRadius: 11, flexShrink: 0,
                background: input.trim() && !thinking
                  ? "linear-gradient(135deg, #ff6200, #cc0044)"
                  : "rgba(255,255,255,0.06)",
                border: "none",
                cursor: input.trim() && !thinking ? "pointer" : "default",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 17, opacity: input.trim() && !thinking ? 1 : 0.35,
                boxShadow: input.trim() && !thinking ? "0 0 18px rgba(255,98,0,0.4)" : "none",
                transition: "all 0.2s"
              }}>
              🚀
            </button>
          </div>

          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            marginTop: 9, padding: "0 2px"
          }}>
            <span style={{
              color: "rgba(255,255,255,0.18)", fontSize: 11,
              fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.07em"
            }}>
              {thinking ? "⚡ SCANNING KNOWLEDGE BASE..." : "ENTER TO SEND · SHIFT+ENTER NEW LINE"}
            </span>
            <div style={{ display: "flex", gap: 6 }}>
              {["PUBG", "FREE FIRE"].map(t => (
                <span key={t} style={{
                  fontSize: 9, fontWeight: 900, letterSpacing: "0.1em",
                  fontFamily: "'Barlow Condensed', sans-serif",
                  color: "rgba(255,98,0,0.45)",
                  border: "1px solid rgba(255,98,0,0.2)",
                  padding: "2px 8px", borderRadius: 4
                }}>{t}</span>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}