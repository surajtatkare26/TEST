import { useEffect, useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import useSEO from "@/hooks/useSEO";

export default function AdminLogin() {
  useSEO({ title: "Admin Login | Vistara Gifts", description: "Vistara Gifts admin login.", canonicalPath: "/admin/login" });
  const { user, login, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/admin/submissions";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) navigate(redirectTo, { replace: true });
  }, [user, navigate, redirectTo]);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter your email and password.");
      return;
    }
    setSubmitting(true);
    const ok = await login(email.trim(), password);
    setSubmitting(false);
    if (ok) {
      toast.success("Signed in.");
      navigate(redirectTo, { replace: true });
    } else {
      toast.error(error || "Invalid email or password.");
    }
  };

  return (
    <div data-testid="page-admin-login" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950 px-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #D4AF37 0%, transparent 50%), radial-gradient(circle at 80% 80%, #D4AF37 0%, transparent 50%)" }} />
      <div className="relative w-full max-w-md">
        <Link to="/" data-testid="admin-back-home" className="inline-flex items-center gap-2 text-white/60 hover:text-[#D4AF37] text-sm mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to site
        </Link>
        <Card className="p-8 md:p-10 border-0 shadow-2xl bg-white">
          <div className="flex items-center gap-3 mb-2">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-emerald-950 text-[#D4AF37] font-display text-lg font-bold">V</span>
            <div>
              <div className="font-display text-lg font-bold text-emerald-950">Vistara Gifts</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-gray-500">Admin Console</div>
            </div>
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-emerald-950 mt-6">Sign in</h1>
          <p className="text-sm text-gray-500 mt-1.5">Authorised personnel only.</p>

          <form onSubmit={onSubmit} className="mt-7 space-y-4" noValidate>
            <div>
              <Label htmlFor="email" className="text-emerald-950 font-medium text-sm">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="username"
                data-testid="admin-login-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="connect@vistaragifts.com"
                className="mt-1.5 h-11 border-gray-300 focus-visible:ring-emerald-950"
              />
            </div>
            <div>
              <Label htmlFor="password" className="text-emerald-950 font-medium text-sm">Password</Label>
              <div className="relative mt-1.5">
                <Input
                  id="password"
                  type={showPwd ? "text" : "password"}
                  autoComplete="current-password"
                  data-testid="admin-login-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-11 border-gray-300 focus-visible:ring-emerald-950 pr-11"
                />
                <button
                  type="button"
                  data-testid="admin-login-toggle-password"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute inset-y-0 right-0 px-3 text-gray-400 hover:text-emerald-950"
                  aria-label="Toggle password"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <Button
              type="submit"
              data-testid="admin-login-submit"
              disabled={submitting}
              className="w-full h-11 bg-emerald-950 hover:bg-emerald-900 text-white mt-2"
            >
              <Lock className="w-4 h-4 mr-2" />
              {submitting ? "Signing in…" : "Sign in"}
            </Button>
          </form>
          <p className="mt-6 text-center text-xs text-gray-400">
            Vistara Gifts © 2026 · Secure admin area
          </p>
        </Card>
      </div>
    </div>
  );
}
