"use client";
import { supabase } from "@/lib/supabase";

export default function Home() {
  
  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "github",
      options: { redirectTo: `https://gazellelike-subjunctively-marlena.ngrok-free.dev/api/auth/callback`,
    }
  });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0A0F1A", color: "#CBD5E1", fontFamily: "'IBM Plex Mono', monospace", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 40, textAlign: "center", backgroundImage: "radial-gradient(ellipse at 50% 0%, rgba(239,68,68,0.08) 0%, transparent 60%)" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500&family=Syne:wght@700;800&display=swap'); * { box-sizing: border-box; }`}</style>

      <div style={{ fontSize: 64, marginBottom: 20 }}>🔪</div>
      <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 64, fontWeight: 800, color: "#fff", letterSpacing: 4, marginBottom: 16, lineHeight: 1 }}>AUTOPSY</h1>
      <p style={{ fontSize: 16, color: "#64748B", marginBottom: 8, letterSpacing: 1 }}>AI code review that finds what's killing your codebase.</p>
      <p style={{ fontSize: 12, color: "#374151", marginBottom: 48 }}>Installs in 60 seconds. Reviews every PR automatically.</p>

      <div style={{ display: "flex", gap: 40, marginBottom: 56, justifyContent: "center" }}>
        {["Bugs & logic errors", "Security vulnerabilities", "Performance traps", "Design issues"].map(f => (
          <div key={f} style={{ fontSize: 11, color: "#475569", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ color: "#EF4444" }}>›</span> {f}
          </div>
        ))}
      </div>

      <button onClick={handleLogin} style={{ padding: "16px 40px", background: "#EF4444", border: "none", borderRadius: 10, color: "#fff", fontSize: 14, fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: 2, cursor: "pointer", marginBottom: 16 }}>
        INSTALL WITH GITHUB →
      </button>
      <div style={{ fontSize: 11, color: "#374151" }}>Free · 5 PR reviews/month · No credit card needed</div>

      <div style={{ marginTop: 64, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, maxWidth: 700, width: "100%" }}>
        {[
          { label: "FREE", price: "$0", features: ["5 PR reviews/mo", "Public & private repos", "Bug + security scan"] },
          { label: "PRO", price: "$19/mo", features: ["Unlimited reviews", "Custom rule config", "Slack notifications", "7-day free trial"], highlight: true },
        ].map(plan => (
          <div key={plan.label} style={{ padding: "24px", borderRadius: 12, border: `1px solid ${plan.highlight ? "#EF444444" : "rgba(255,255,255,0.07)"}`, background: plan.highlight ? "rgba(239,68,68,0.05)" : "rgba(255,255,255,0.02)" }}>
            <div style={{ fontSize: 10, color: plan.highlight ? "#EF4444" : "#475569", letterSpacing: 2, marginBottom: 8 }}>{plan.label}</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, color: "#fff", marginBottom: 16 }}>{plan.price}</div>
            {plan.features.map(f => <div key={f} style={{ fontSize: 11, color: "#64748B", padding: "5px 0", borderBottom: "1px solid rgba(255,255,255,0.04)", display: "flex", alignItems: "center", gap: 8 }}><span style={{ color: plan.highlight ? "#EF4444" : "#374151" }}>›</span>{f}</div>)}
          </div>
        ))}
      </div>
    </div>
  );
}
