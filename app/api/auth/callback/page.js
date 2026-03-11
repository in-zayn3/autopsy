"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";


export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    
     supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session) {
        router.push("/dashboard");
        }
     });

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        router.push("/dashboard");
      } else {
        router.push("/?error=auth_failed");
      }
    });
  }, [router]);

  return <p>Logging you in...</p>;
}