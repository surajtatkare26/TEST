import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchSubmissions, fetchStats } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Mail, Phone, Building2, MessageSquare, Calendar, LogOut, ShieldCheck } from "lucide-react";

export default function Admin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({ total: 0, quote: 0, contact: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [s, list] = await Promise.all([fetchStats(), fetchSubmissions()]);
      setStats(s);
      setItems(list);
    } catch (e) {
      const status = e?.response?.status;
      if (status === 401) {
        logout();
        navigate("/admin/login", { replace: true });
        return;
      }
      setError("Failed to load submissions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);

  const onLogout = () => {
    logout();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div data-testid="page-admin" className="min-h-screen bg-[#FAF7F1] py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">Admin Console</span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-emerald-950 mt-2">Submissions</h1>
            {user && (
              <div className="inline-flex items-center gap-2 mt-2 text-xs text-gray-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-950" />
                Signed in as <span className="font-medium text-emerald-950">{user.email}</span>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <Button data-testid="admin-refresh" onClick={load} variant="outline" className="border-emerald-950/20 text-emerald-950">
              <RefreshCw className="w-4 h-4 mr-2" /> Refresh
            </Button>
            <Button data-testid="admin-logout" onClick={onLogout} variant="outline" className="border-red-200 text-red-700 hover:bg-red-50">
              <LogOut className="w-4 h-4 mr-2" /> Sign out
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Total", value: stats.total },
            { label: "Quote Requests", value: stats.quote },
            { label: "General Enquiries", value: stats.contact },
          ].map((s) => (
            <Card key={s.label} className="p-6 bg-white border border-gray-100">
              <div className="text-xs uppercase tracking-widest text-gray-500">{s.label}</div>
              <div className="font-display text-3xl font-bold text-emerald-950 mt-1">{s.value}</div>
            </Card>
          ))}
        </div>

        {error && <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded mb-4">{error}</div>}

        <div className="space-y-4">
          {loading ? (
            <div className="text-gray-500 text-sm">Loading…</div>
          ) : items.length === 0 ? (
            <Card className="p-10 bg-white border border-gray-100 text-center text-gray-500">
              No submissions yet.
            </Card>
          ) : (
            items.map((s) => (
              <Card key={s.id} data-testid={`submission-${s.id}`} className="p-6 bg-white border border-gray-100">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className={`px-2.5 py-1 text-[10px] uppercase tracking-widest rounded-full ${s.source === "quote" ? "bg-[#D4AF37]/15 text-[#7a5e0a]" : "bg-emerald-950/10 text-emerald-950"}`}>{s.source}</span>
                    <h3 className="font-display text-lg font-semibold text-emerald-950">{s.full_name}</h3>
                    {s.company_name && <span className="text-sm text-gray-500 inline-flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5" />{s.company_name}</span>}
                  </div>
                  <span className="text-xs text-gray-500 inline-flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{new Date(s.created_at).toLocaleString()}</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-2 mt-4 text-sm">
                  <a href={`mailto:${s.email}`} className="text-gray-700 inline-flex items-center gap-2 hover:text-emerald-950"><Mail className="w-4 h-4" />{s.email}</a>
                  <a href={`tel:${s.phone}`} className="text-gray-700 inline-flex items-center gap-2 hover:text-emerald-950"><Phone className="w-4 h-4" />{s.phone}</a>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-start gap-2 text-sm text-gray-700">
                  <MessageSquare className="w-4 h-4 mt-0.5 text-emerald-950 flex-shrink-0" />
                  <p className="whitespace-pre-wrap">{s.requirement_details}</p>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
