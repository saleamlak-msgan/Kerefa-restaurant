import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/providers/trpc";
import {
  Shield,
  Trash2,
  Users,
  MessageSquare,
  TrendingUp,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Search,
  ArrowUpDown,
} from "lucide-react";
import { toast } from "sonner";

export default function Admin() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === "admin";

  // Redirect non-admin users
  useEffect(() => {
    if (!authLoading && (!isAuthenticated || !isAdmin)) {
      navigate("/");
    }
  }, [authLoading, isAuthenticated, isAdmin, navigate]);

  if (authLoading) {
    return (
      <main className="pt-20 min-h-screen flex items-center justify-center">
        <div className="inline-block w-8 h-8 border-2 border-[var(--kerefa-accent)] border-t-transparent rounded-full animate-spin" />
      </main>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return <AdminDashboard />;
}

function AdminDashboard() {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [sortDesc, setSortDesc] = useState(true);
  const pageSize = 20;

  const utils = trpc.useUtils();

  const { data: messages = [], isLoading: messagesLoading } =
    trpc.message.list.useQuery({
      limit: 100,
      offset: 0,
    });

  const { data: stats } = trpc.message.stats.useQuery();

  const deleteMutation = trpc.message.delete.useMutation({
    onSuccess: () => {
      utils.message.list.invalidate();
      utils.message.stats.invalidate();
      toast.success("Message deleted");
    },
    onError: () => {
      toast.error("Failed to delete message");
    },
  });

  // Filter and sort
  const filtered = messages
    .filter(
      (m) =>
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.email.toLowerCase().includes(search.toLowerCase()) ||
        m.content.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const aTime = new Date(a.createdAt).getTime();
      const bTime = new Date(b.createdAt).getTime();
      return sortDesc ? bTime - aTime : aTime - bTime;
    });

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice(page * pageSize, (page + 1) * pageSize);

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <main className="pt-20 md:pt-24 min-h-screen">
      <div className="kerefa-container py-8 md:py-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <Shield size={24} className="text-[var(--kerefa-accent)]" />
            <h1 className="font-display text-2xl md:text-3xl font-bold text-[var(--kerefa-cream)]">
              Admin Dashboard
            </h1>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <StatCard
            icon={<MessageSquare size={20} />}
            label="Total Messages"
            value={stats?.total ?? 0}
          />
          <StatCard
            icon={<Calendar size={20} />}
            label="Today"
            value={stats?.today ?? 0}
          />
          <StatCard
            icon={<TrendingUp size={20} />}
            label="This Week"
            value={stats?.week ?? 0}
          />
        </div>

        {/* Search */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--kerefa-accent-muted)]"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              placeholder="Search messages..."
              className="w-full pl-9 pr-4 py-2.5 bg-[var(--kerefa-card)] border border-[var(--kerefa-card-border)] rounded-sm text-[var(--kerefa-cream)] text-sm placeholder:text-[var(--kerefa-accent-muted)] focus:outline-none focus:border-[var(--kerefa-accent)] transition-colors"
            />
          </div>
          <button
            onClick={() => setSortDesc(!sortDesc)}
            className="flex items-center gap-2 px-4 py-2.5 border border-[var(--kerefa-card-border)] text-[var(--kerefa-taupe)] text-sm hover:text-[var(--kerefa-cream)] hover:border-[var(--kerefa-accent-muted)] transition-colors rounded-sm"
          >
            <ArrowUpDown size={14} />
            {sortDesc ? "Newest First" : "Oldest First"}
          </button>
        </div>

        {/* Table */}
        <div className="bg-[var(--kerefa-card)] border border-[var(--kerefa-card-border)] rounded-xl overflow-hidden">
          {messagesLoading ? (
            <div className="text-center py-12">
              <div className="inline-block w-8 h-8 border-2 border-[var(--kerefa-accent)] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[var(--kerefa-card-border)]">
                      <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-[var(--kerefa-accent-muted)] uppercase tracking-wider">
                        ID
                      </th>
                      <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-[var(--kerefa-accent-muted)] uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-[var(--kerefa-accent-muted)] uppercase tracking-wider hidden md:table-cell">
                        Email
                      </th>
                      <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-[var(--kerefa-accent-muted)] uppercase tracking-wider">
                        Message
                      </th>
                      <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-[var(--kerefa-accent-muted)] uppercase tracking-wider hidden lg:table-cell">
                        Date
                      </th>
                      <th className="px-4 md:px-6 py-3 text-right text-xs font-medium text-[var(--kerefa-accent-muted)] uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--kerefa-card-border)]">
                    {paginated.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-6 py-12 text-center text-[var(--kerefa-taupe)]"
                        >
                          {search
                            ? "No messages match your search"
                            : "No messages yet"}
                        </td>
                      </tr>
                    ) : (
                      paginated.map((msg) => (
                        <tr
                          key={msg.id}
                          className="hover:bg-[#1A1410]/50 transition-colors"
                        >
                          <td className="px-4 md:px-6 py-4 text-sm text-[var(--kerefa-accent-muted)] font-mono-kerefa">
                            #{msg.id}
                          </td>
                          <td className="px-4 md:px-6 py-4 text-sm text-[var(--kerefa-cream)] font-medium">
                            <div className="flex items-center gap-2">
                              <Users size={14} className="text-[var(--kerefa-accent)]" />
                              {msg.name}
                            </div>
                          </td>
                          <td className="px-4 md:px-6 py-4 text-sm text-[var(--kerefa-taupe)] hidden md:table-cell">
                            {msg.email}
                          </td>
                          <td className="px-4 md:px-6 py-4 text-sm text-[var(--kerefa-taupe)] max-w-xs truncate">
                            {msg.content}
                          </td>
                          <td className="px-4 md:px-6 py-4 text-sm text-[var(--kerefa-accent-muted)] hidden lg:table-cell whitespace-nowrap">
                            {formatDate(msg.createdAt)}
                          </td>
                          <td className="px-4 md:px-6 py-4 text-right">
                            <button
                              onClick={() => {
                                if (
                                  confirm(
                                    "Are you sure you want to delete this message?"
                                  )
                                ) {
                                  deleteMutation.mutate({ id: msg.id });
                                }
                              }}
                              disabled={deleteMutation.isPending}
                              className="text-red-400 hover:text-red-300 transition-colors disabled:opacity-50"
                              title="Delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between px-4 md:px-6 py-4 border-t border-[var(--kerefa-card-border)]">
                  <p className="text-sm text-[var(--kerefa-taupe)]">
                    Showing {page * pageSize + 1} -{" "}
                    {Math.min((page + 1) * pageSize, filtered.length)} of{" "}
                    {filtered.length}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setPage(Math.max(0, page - 1))}
                      disabled={page === 0}
                      className="p-2 border border-[var(--kerefa-card-border)] rounded-sm text-[var(--kerefa-taupe)] hover:text-[var(--kerefa-cream)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <span className="text-sm text-[var(--kerefa-taupe)] px-2">
                      {page + 1} / {totalPages}
                    </span>
                    <button
                      onClick={() =>
                        setPage(Math.min(totalPages - 1, page + 1))
                      }
                      disabled={page >= totalPages - 1}
                      className="p-2 border border-[var(--kerefa-card-border)] rounded-sm text-[var(--kerefa-taupe)] hover:text-[var(--kerefa-cream)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="bg-[var(--kerefa-card)] border border-[var(--kerefa-card-border)] rounded-xl p-5 md:p-6">
      <div className="flex items-center gap-3 mb-3">
        <div className="text-[var(--kerefa-accent)]">{icon}</div>
        <span className="text-sm text-[var(--kerefa-taupe)]">{label}</span>
      </div>
      <p className="font-mono-kerefa text-2xl md:text-3xl font-medium text-[var(--kerefa-cream)]">
        {value}
      </p>
    </div>
  );
}
