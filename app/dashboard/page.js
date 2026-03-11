"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter, useSearchParams } from "next/navigation";

const FREE_LIMIT = 5;

const severityColors = {
  clean: "#10B981",
  minor: "#F59E0B",
  major: "#EF4444",
  critical: "#7C3AED",
};

export default function Dashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const upgraded = searchParams.get("upgraded");

  const [user, setUser] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session: currentSession } }) => {
    if (currentSession) {
      setSession(currentSession);
    }
  });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
    async (event, currentSession) => {
      if (!currentSession) {
        router.push("/");
        return;
      }
      setSession(currentSession);
      const authUser = currentSession.user;

      await supabase.from("users").upsert({
        id: authUser.id,
        github_username: authUser.user_metadata?.user_name,
        email: authUser.email,
        plan: "free",
        pr_reviews_this_month: 0,
      }, { onConflict: "id", ignoreDuplicates: true });

      const { data: dbUser, error } = await supabase
        .from("users")
        .select("*")
        .eq("id", authUser.id)
        .single();

      console.log("dbUser:", dbUser, "error:", error);

      if (!dbUser) { router.push("/"); return; }

      const { data: recentReviews } = await supabase
        .from("reviews")
        .select("*")
        .eq("user_id", authUser.id)
        .order("created_at", { ascending: false })
        .limit(20);

      setUser(dbUser);
      setReviews(recentReviews || []);
      setLoading(false);
    }
  );

  return () => subscription.unsubscribe();
}, []);

  const handleUpgrade = async () => { 
     console.log("session at click:", session);
     console.log("access_token:", session.access_token);
    if (!session) { router.push("/"); return; }
  

    const res = await fetch("/api/stripe?action=checkout", { method: "POST", headers: { Authorization: `Bearer ${session.access_token}` } });
    const { url, error } = await res.json();
    if (error) { console.error(error); return; }
    window.location.href = url;
  };

  const handleManageBilling = async () => {
    if (!session) { router.push("/"); return; }



    const res = await fetch("/api/stripe?action=portal", { method: "POST",  headers: { Authorization: `Bearer ${session.access_token}` } });
    const { url, error } = await res.json();
    if (error) { console.error(error); return; }
    window.location.href = url;
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#0A0F1A", display: "flex", alignItems: "center", justifyContent: "center", color: "#EF4444", fontFamily: "monospace", fontSize: 14 }}>
      Loading autopsy results...
    </div>
  );

  if (!user) return <p>Loading...</p>;

  const usagePercent = user.plan === "pro" ? 100 : Math.min((user.pr_reviews_this_month / FREE_LIMIT) * 100, 100);
  const atLimit = user.plan === "free" && user.pr_reviews_this_month >= FREE_LIMIT;

  return (
    <div style={{ minHeight: "100vh", background: "#0A0F1A", color: "#CBD5E1", fontFamily: "'IBM Plex Mono', monospace", padding: "0" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500&family=Syne:wght@700;800&display=swap'); * { box-sizing: border-box; }`}</style>

      {/* Nav */}
      <nav style={{ borderBottom: "1px solid rgba(239,68,68,0.15)", padding: "16px 36px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(0,0,0,0.4)" }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, color: "#EF4444", letterSpacing: 2 }}>🔪 AUTOPSY</div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "#475569" }}>@{user.github_username}</span>
          <span style={{ fontSize: 10, padding: "3px 10px", background: user.plan === "pro" ? "#EF444422" : "rgba(255,255,255,0.05)", color: user.plan === "pro" ? "#EF4444" : "#64748B", borderRadius: 20, border: `1px solid ${user.plan === "pro" ? "#EF444444" : "rgba(255,255,255,0.1)"}` }}>
            {user.plan === "pro" ? "PRO" : "FREE"}
          </span>
          {user.plan === "pro" ? (
            <button onClick={handleManageBilling} style={{ fontSize: 11, padding: "6px 14px", background: "transparent", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, color: "#94A3B8", cursor: "pointer" }}>Billing</button>
          ) : (
            <button onClick={handleUpgrade} style={{ fontSize: 11, padding: "6px 14px", background: "#EF4444", border: "none", borderRadius: 6, color: "#fff", cursor: "pointer", fontWeight: 500 }}>Upgrade $19/mo</button>
          )}
          <button onClick={handleSignOut} style={{ fontSize: 11, padding: "6px 14px", background: "transparent", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 6, color: "#475569", cursor: "pointer" }}>Sign out</button>
        </div>
      </nav>

      <div style={{ padding: "32px 36px" }}>
        {upgraded && (
          <div style={{ marginBottom: 24, padding: "14px 20px", background: "#10B98115", border: "1px solid #10B98133", borderRadius: 8, color: "#10B981", fontSize: 12 }}>
            ✅ You're on Autopsy Pro. Unlimited reviews, activated.
          </div>
        )}

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 32 }}>
          {[
            { label: "REVIEWS THIS MONTH", val: user.pr_reviews_this_month, sub: user.plan === "free" ? `of ${FREE_LIMIT} free` : "unlimited" },
            { label: "TOTAL REVIEWS", val: reviews.length, sub: "all time" },
            { label: "ISSUES FOUND", val: reviews.reduce((a, r) => a + (r.issues_found || 0), 0), sub: "across all PRs" },
            { label: "CRITICAL PRs", val: reviews.filter(r => r.severity === "critical").length, sub: "blocked from merging" },
          ].map(s => (
            <div key={s.label} style={{ padding: "18px 20px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}>
              <div style={{ fontSize: 9, color: "#475569", letterSpacing: 2, marginBottom: 8 }}>{s.label}</div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, color: "#fff", marginBottom: 4 }}>{s.val}</div>
              <div style={{ fontSize: 10, color: "#475569" }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Usage bar */}
        {user.plan === "free" && (
          <div style={{ marginBottom: 28, padding: "16px 20px", borderRadius: 10, border: `1px solid ${atLimit ? "#EF444433" : "rgba(255,255,255,0.07)"}`, background: atLimit ? "#EF444408" : "rgba(255,255,255,0.02)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 11 }}>
              <span style={{ color: "#94A3B8" }}>Monthly usage — Free plan</span>
              <span style={{ color: atLimit ? "#EF4444" : "#94A3B8" }}>{user.pr_reviews_this_month} / {FREE_LIMIT} PRs</span>
            </div>
            <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2 }}>
              <div style={{ height: "100%", width: `${usagePercent}%`, background: atLimit ? "#EF4444" : "#F97316", borderRadius: 2, transition: "width 0.5s" }} />
            </div>
            {atLimit && <div style={{ marginTop: 10, fontSize: 11, color: "#EF4444" }}>Limit reached — <button onClick={handleUpgrade} style={{ background: "none", border: "none", color: "#EF4444", cursor: "pointer", textDecoration: "underline", fontSize: 11, fontFamily: "monospace" }}>upgrade to Pro</button> for unlimited.</div>}
          </div>
        )}

        {/* Review history */}
        <div style={{ fontSize: 9, color: "#475569", letterSpacing: 3, marginBottom: 14 }}>RECENT REVIEWS</div>

        {reviews.length === 0 ? (
          <div style={{ padding: "40px", textAlign: "center", border: "1px dashed rgba(255,255,255,0.08)", borderRadius: 10, color: "#374151" }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🔪</div>
            <div style={{ fontSize: 13, marginBottom: 8 }}>No autopsies yet.</div>
            <div style={{ fontSize: 11 }}>Install the GitHub App on a repo and open a PR.</div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {reviews.map(r => (
              <div key={r.id} style={{ padding: "16px 20px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)", display: "grid", gridTemplateColumns: "1fr auto auto auto", alignItems: "center", gap: 20 }}>
                <div>
                  <div style={{ fontSize: 13, color: "#fff", marginBottom: 4 }}>{r.pr_title || `PR #${r.pr_number}`}</div>
                  <div style={{ fontSize: 10, color: "#475569" }}>{r.repo_full_name} · PR #{r.pr_number} · by @{r.pr_author}</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 11, color: "#94A3B8" }}>{r.issues_found} issues</div>
                </div>
                <div>
                  <span style={{ fontSize: 10, padding: "4px 10px", background: `${severityColors[r.severity] || "#64748B"}22`, color: severityColors[r.severity] || "#64748B", borderRadius: 20, border: `1px solid ${severityColors[r.severity] || "#64748B"}44` }}>
                    {r.severity || "unknown"}
                  </span>
                </div>
                <div style={{ fontSize: 10, color: "#374151" }}>
                  {new Date(r.created_at).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
