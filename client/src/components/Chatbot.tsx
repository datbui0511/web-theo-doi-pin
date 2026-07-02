import { useState, useRef, useEffect } from "react";
import { vehiclesData, driversData } from "@/lib/data";

const SUGGESTIONS = [
  "Xe nào cần sạc ngay?",
  "Tài xế nào ca sáng?",
  "Tổng kết đội xe hôm nay",
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "👋 Xin chào! Tôi là trợ lý AI của Green Logistics. Hỏi tôi bất cứ điều gì về đội xe nhé!" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Hàm phân tích từ khóa và tự tạo câu trả lời
  const generateResponse = (text: string) => {
    const query = text.toLowerCase();

    if (query.includes("pin") || query.includes("sạc")) {
      const lowBatteryVehicles = vehiclesData.filter((v: any) => v.currentBattery < 50);
      if (lowBatteryVehicles.length > 0) {
        return `🔋 Có ${lowBatteryVehicles.length} xe đang có pin dưới 50% cần chú ý: ` + 
               lowBatteryVehicles.map((v: any) => `${v.licensePlate} (${v.currentBattery}%)`).join(", ");
      }
      return "🔋 Tuyệt vời! Hiện tại tất cả các xe đều có mức pin an toàn (trên 50%).";
    }

    if (query.includes("tài xế") || query.includes("ca")) {
      return `👨‍✈️ Đội xe hiện có tổng cộng ${driversData.length} tài xế. Một số tài xế đang trực: ` + 
             driversData.slice(0, 3).map((d: any) => d.name).join(", ") + "...";
    }

    if (query.includes("tổng kết") || query.includes("xe")) {
      return `📊 Báo cáo nhanh: Hệ thống quản lý tổng cộng ${vehiclesData.length} chiếc xe và ${driversData.length} tài xế.`;
    }

    return "🤖 Xin lỗi, tôi đang hoạt động ở chế độ ngoại tuyến. Hãy thử hỏi tôi các từ khóa: 'pin', 'sạc', 'tài xế', 'tổng kết' nhé!";
  };

  const send = (overrideInput?: string) => {
    const text = overrideInput || input;
    if (!text.trim()) return;

    const newMessages = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const botReply = generateResponse(text);
      setMessages([...newMessages, { role: "assistant", content: botReply }]);
      setLoading(false);
    }, 800); 
  };

  return (
    <>
      {/* Nút mở chatbot */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          style={{
            position: "fixed", bottom: 24, right: 24,
            width: 56, height: 56,
            background: "linear-gradient(135deg,#1D9E75,#0F6E56)",
            border: "none", borderRadius: "50%",
            fontSize: 24, cursor: "pointer",
            boxShadow: "0 4px 16px rgba(15,110,86,0.4)",
            zIndex: 999,
          }}
          title="Mở trợ lý AI"
        >
          🤖
        </button>
      )}

      {/* Cửa sổ chat */}
      {open && (
        <div style={{
          position: "fixed", bottom: 24, right: 24,
          width: 360, height: 500,
          background: "white", borderRadius: 16,
          boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
          display: "flex", flexDirection: "column",
          zIndex: 1000, border: "1px solid #E1F5EE", overflow: "hidden",
        }}>
          {/* Header */}
          <div style={{ background: "linear-gradient(135deg,#1D9E75,#0F6E56)", padding: "14px 16px", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, background: "rgba(255,255,255,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🤖</div>
            <div style={{ flex: 1 }}>
              <div style={{ color: "white", fontWeight: 500, fontSize: 14 }}>Trợ lý AI</div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 11 }}>Green Logistics · Luôn trực tuyến</div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background: "rgba(255,255,255,0.2)", border: "none", color: "white", borderRadius: 8, padding: "4px 10px", cursor: "pointer", fontSize: 16 }}>✕</button>
          </div>

          {/* Tin nhắn */}
          <div style={{ flex: 1, overflowY: "auto", padding: 12, display: "flex", flexDirection: "column", gap: 10 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                {m.role === "assistant" && (
                  <div style={{ width: 28, height: 28, background: "#E1F5EE", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, flexShrink: 0, marginRight: 6, alignSelf: "flex-end" }}>🤖</div>
                )}
                <div style={{
                  maxWidth: "78%", padding: "9px 12px",
                  borderRadius: m.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
                  background: m.role === "user" ? "#0F6E56" : "#F5F5F5",
                  color: m.role === "user" ? "white" : "#1a1a1a",
                  fontSize: 13, lineHeight: 1.5, whiteSpace: "pre-wrap",
                }}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 28, height: 28, background: "#E1F5EE", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>🤖</div>
                <div style={{ background: "#F5F5F5", borderRadius: "14px 14px 14px 4px", padding: "12px 16px", display: "flex", gap: 4 }}>
                  {[0, 1, 2].map(i => (
                    <span key={i} style={{ width: 6, height: 6, background: "#9FE1CB", borderRadius: "50%", display: "inline-block", animation: `bounce 1s infinite ${i * 0.2}s` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Gợi ý nhanh */}
          {messages.length <= 1 && (
            <div style={{ padding: "0 12px 8px", display: "flex", flexWrap: "wrap", gap: 6 }}>
              {SUGGESTIONS.map(s => (
                <button key={s} onClick={() => send(s)} style={{ background: "#E1F5EE", border: "1px solid #9FE1CB", borderRadius: 99, padding: "4px 10px", fontSize: 11, color: "#0F6E56", cursor: "pointer" }}>
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Ô nhập */}
          <div style={{ padding: "10px 12px", borderTop: "1px solid #f0f0f0", display: "flex", gap: 8 }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send()}
              placeholder="Hỏi về đội xe..."
              style={{ flex: 1, border: "1px solid #E1F5EE", borderRadius: 99, padding: "8px 14px", fontSize: 13, outline: "none" }}
            />
            <button
              onClick={() => send()}
              disabled={loading || !input.trim()}
              style={{ background: input.trim() ? "#0F6E56" : "#ccc", border: "none", borderRadius: "50%", width: 36, height: 36, color: "white", cursor: input.trim() ? "pointer" : "default", fontSize: 16, flexShrink: 0 }}
            >
              ➤
            </button>
          </div>

          <style>{`@keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }`}</style>
        </div>
      )}
    </>
  );
}