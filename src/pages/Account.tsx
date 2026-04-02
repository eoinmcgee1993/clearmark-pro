import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import Header from "@/components/Header";

interface SubscriptionInfo {
  subscribed: boolean;
  subscription_end: string | null;
}

interface ScanHistoryEntry {
  id: string;
  url: string;
  score: number;
  paid: boolean;
  created_at: string;
}

const Account = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ email: string; name: string; created: string } | null>(null);
  const [subscription, setSubscription] = useState<SubscriptionInfo | null>(null);
  const [scans, setScans] = useState<ScanHistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/auth", { replace: true });
        return;
      }

      const u = session.user;
      setUser({
        email: u.email || "",
        name: u.user_metadata?.full_name || u.user_metadata?.name || u.email || "",
        created: new Date(u.created_at).toLocaleDateString("en-US", {
          year: "numeric", month: "long", day: "numeric",
        }),
      });

      const [subRes, scanRes] = await Promise.all([
        supabase.functions.invoke("check-subscription"),
        supabase.from("scan_history")
          .select("id, url, score, paid, created_at")
          .eq("user_id", u.id)
          .order("created_at", { ascending: false })
          .limit(10),
      ]);

      if (subRes.data) setSubscription(subRes.data as SubscriptionInfo);
      if (scanRes.data) setScans(scanRes.data as ScanHistoryEntry[]);
      setLoading(false);
    };
    load();
  }, [navigate]);

  const handleManageBilling = async () => {
    try {
      const { data, error } = await supabase.functions.invoke("customer-portal");
      if (error) throw error;
      if (data?.url) window.location.href = data.url;
    } catch {
      toast.error("Unable to open billing portal.");
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/", { replace: true });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header onSignOut={handleSignOut} showAuth />
        <section className="pt-32 pb-16 px-8">
          <div className="container mx-auto max-w-3xl text-center">
            <div className="animate-pulse font-body text-sm text-muted-foreground">Loading account…</div>
          </div>
        </section>
      </div>
    );
  }

  const totalScans = scans.length;
  const unlockedScans = scans.filter((s) => s.paid).length;

  return (
    <div className="min-h-screen bg-background">
      <Header onSignOut={handleSignOut} showAuth />
      <section className="pt-32 pb-16 px-8">
        <div className="container mx-auto max-w-3xl">
          {/* Page Header */}
          <div className="text-center mb-12 animate-fade-in">
            <span className="inline-block font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
              Account Settings
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
              Your <span className="text-primary italic">Account</span>
            </h1>
          </div>

          {/* Profile Card */}
          <div className="cm-border p-8 shadow-card mb-6 animate-fade-in">
            <h2 className="font-heading text-xl font-bold text-foreground mb-6">Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-body text-sm">
              <div>
                <span className="text-muted-foreground text-[10px] tracking-[0.15em] uppercase block mb-1">Name</span>
                <p className="text-foreground">{user?.name || "—"}</p>
              </div>
              <div>
                <span className="text-muted-foreground text-[10px] tracking-[0.15em] uppercase block mb-1">Email</span>
                <p className="text-foreground">{user?.email || "—"}</p>
              </div>
              <div>
                <span className="text-muted-foreground text-[10px] tracking-[0.15em] uppercase block mb-1">Member Since</span>
                <p className="text-foreground">{user?.created || "—"}</p>
              </div>
              <div>
                <span className="text-muted-foreground text-[10px] tracking-[0.15em] uppercase block mb-1">Authentication</span>
                <p className="text-foreground">Google OAuth</p>
              </div>
            </div>
          </div>

          {/* Subscription Card */}
          <div className="cm-border p-8 shadow-card mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h2 className="font-heading text-xl font-bold text-foreground mb-6">Subscription</h2>
            {subscription?.subscribed ? (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <span className="inline-block bg-verified-green/10 text-verified-green font-body text-[9px] tracking-[0.15em] uppercase px-3 py-1">
                    Active
                  </span>
                  <span className="font-body text-sm text-foreground font-medium">
                    Verification Monitoring — $49/month
                  </span>
                </div>
                {subscription.subscription_end && (
                  <div>
                    <span className="text-muted-foreground text-[10px] tracking-[0.15em] uppercase block mb-1">
                      Current Period Ends
                    </span>
                    <p className="font-body text-sm text-foreground">
                      {new Date(subscription.subscription_end).toLocaleDateString("en-US", {
                        year: "numeric", month: "long", day: "numeric",
                      })}
                    </p>
                  </div>
                )}
                <button
                  onClick={handleManageBilling}
                  className="border border-border px-8 py-3.5 font-body text-xs tracking-[0.2em] uppercase text-foreground transition-all duration-300 hover:bg-muted"
                >
                  Manage Subscription
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="inline-block bg-muted text-muted-foreground font-body text-[9px] tracking-[0.15em] uppercase px-3 py-1">
                    No Active Subscription
                  </span>
                </div>
                <p className="font-body text-sm text-muted-foreground">
                  Subscribe to Verification Monitoring for unlimited scans and continuous schema tracking.
                </p>
                <button
                  onClick={async () => {
                    try {
                      const { data, error } = await supabase.functions.invoke("create-subscription");
                      if (error) throw error;
                      if (data?.url) window.location.href = data.url;
                    } catch {
                      toast.error("Unable to start checkout.");
                    }
                  }}
                  className="bg-primary text-primary-foreground px-10 py-4 font-body text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated active:scale-[0.98]"
                >
                  Subscribe — $49/month
                </button>
              </div>
            )}
          </div>

          {/* Usage Stats Card */}
          <div className="cm-border p-8 shadow-card mb-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h2 className="font-heading text-xl font-bold text-foreground mb-6">Usage</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <span className="font-heading text-3xl font-bold text-foreground">{totalScans}</span>
                <p className="font-body text-[10px] tracking-[0.15em] uppercase text-muted-foreground mt-1">
                  Total Scans
                </p>
              </div>
              <div className="text-center">
                <span className="font-heading text-3xl font-bold text-foreground">{unlockedScans}</span>
                <p className="font-body text-[10px] tracking-[0.15em] uppercase text-muted-foreground mt-1">
                  Reports Unlocked
                </p>
              </div>
            </div>
          </div>

          {/* Recent Scans */}
          {scans.length > 0 && (
            <div className="cm-border p-8 shadow-card animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <h2 className="font-heading text-xl font-bold text-foreground mb-6">Recent Scans</h2>
              <div className="space-y-3">
                {scans.map((scan) => (
                  <div key={scan.id} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-sm text-foreground truncate">{scan.url}</p>
                      <p className="font-body text-[10px] text-muted-foreground mt-0.5">
                        {new Date(scan.created_at).toLocaleDateString("en-US", {
                          month: "short", day: "numeric", year: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 ml-4">
                      <span className={`font-heading text-lg font-bold ${
                        scan.score >= 80 ? "text-verified-green" :
                        scan.score >= 50 ? "text-yellow-600" :
                        "text-primary"
                      }`}>
                        {scan.score}
                      </span>
                      <span className={`font-body text-[9px] tracking-[0.1em] uppercase px-2 py-0.5 ${
                        scan.paid
                          ? "bg-verified-green/10 text-verified-green"
                          : "bg-muted text-muted-foreground"
                      }`}>
                        {scan.paid ? "Unlocked" : "Locked"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => navigate("/history")}
                className="mt-6 font-body text-xs tracking-[0.2em] uppercase text-primary hover:text-foreground transition-colors"
              >
                View All History →
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Account;
