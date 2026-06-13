import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Send, User, Calendar, MessageSquare } from "lucide-react";
import { toast } from "sonner";

export default function Messages() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const utils = trpc.useUtils();
  const { data: messages = [], isLoading } = trpc.message.list.useQuery({
    limit: 50,
    offset: 0,
  });

  const createMutation = trpc.message.create.useMutation({
    onSuccess: () => {
      utils.message.list.invalidate();
      setName("");
      setEmail("");
      setContent("");
      setErrors({});
      toast.success("Message posted successfully!");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to post message");
    },
  });

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "Please enter a valid email";
    if (!content.trim()) newErrors.content = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    createMutation.mutate({ name: name.trim(), email: email.trim(), content: content.trim() });
  };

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
      {/* Hero */}
      <section className="py-16 md:py-20 text-center">
        <div className="kerefa-container">
          <p className="kerefa-label mb-4">Community</p>
          <h1 className="font-display text-[clamp(2.5rem,6vw,4rem)] font-bold text-[var(--kerefa-cream)] mb-4">
            Guest Book
          </h1>
          <p className="kerefa-body max-w-xl mx-auto">
            Share your Kerefa experience with us
          </p>
        </div>
      </section>

      {/* Form + Messages */}
      <section className="pb-20 md:pb-28">
        <div className="kerefa-container">
          <div className="grid lg:grid-cols-[400px_1fr] gap-10 lg:gap-16">
            {/* Form */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="bg-[var(--kerefa-card)] border border-[var(--kerefa-card-border)] rounded-xl p-6 md:p-8">
                <div className="flex items-center gap-2 mb-6">
                  <MessageSquare size={20} className="text-[var(--kerefa-accent)]" />
                  <h2 className="font-display text-xl font-semibold text-[var(--kerefa-cream)]">
                    Leave a Message
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm text-[var(--kerefa-taupe)] mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`w-full px-4 py-2.5 bg-[#1A1410] border rounded-sm text-[var(--kerefa-cream)] text-sm placeholder:text-[var(--kerefa-accent-muted)] focus:outline-none focus:border-[var(--kerefa-accent)] transition-colors ${
                        errors.name ? "border-red-500" : "border-[var(--kerefa-card-border)]"
                      }`}
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm text-[var(--kerefa-taupe)] mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full px-4 py-2.5 bg-[#1A1410] border rounded-sm text-[var(--kerefa-cream)] text-sm placeholder:text-[var(--kerefa-accent-muted)] focus:outline-none focus:border-[var(--kerefa-accent)] transition-colors ${
                        errors.email ? "border-red-500" : "border-[var(--kerefa-card-border)]"
                      }`}
                      placeholder="your@email.com"
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm text-[var(--kerefa-taupe)] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      rows={4}
                      className={`w-full px-4 py-2.5 bg-[#1A1410] border rounded-sm text-[var(--kerefa-cream)] text-sm placeholder:text-[var(--kerefa-accent-muted)] focus:outline-none focus:border-[var(--kerefa-accent)] transition-colors resize-none ${
                        errors.content ? "border-red-500" : "border-[var(--kerefa-card-border)]"
                      }`}
                      placeholder="Share your thoughts..."
                    />
                    {errors.content && (
                      <p className="text-red-400 text-xs mt-1">{errors.content}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={createMutation.isPending}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[var(--kerefa-accent)] text-[var(--kerefa-bg)] font-medium text-sm tracking-wide hover:bg-[var(--kerefa-accent-hover)] transition-colors rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send size={14} />
                    {createMutation.isPending ? "Posting..." : "Post Message"}
                  </button>
                </form>
              </div>
            </div>

            {/* Messages List */}
            <div>
              <h2 className="font-display text-xl font-semibold text-[var(--kerefa-cream)] mb-6 flex items-center gap-2">
                <MessageSquare size={20} className="text-[var(--kerefa-accent)]" />
                Messages ({messages.length})
              </h2>

              {isLoading ? (
                <div className="text-center py-12">
                  <div className="inline-block w-8 h-8 border-2 border-[var(--kerefa-accent)] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : messages.length === 0 ? (
                <div className="text-center py-12 bg-[var(--kerefa-card)] border border-[var(--kerefa-card-border)] rounded-xl">
                  <MessageSquare size={32} className="text-[var(--kerefa-accent-muted)] mx-auto mb-3" />
                  <p className="text-[var(--kerefa-taupe)]">
                    No messages yet. Be the first to leave one!
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className="bg-[var(--kerefa-card)] border border-[var(--kerefa-card-border)] rounded-xl p-5 md:p-6"
                    >
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-[var(--kerefa-accent)]/20 flex items-center justify-center">
                            <User size={14} className="text-[var(--kerefa-accent)]" />
                          </div>
                          <span className="font-medium text-[var(--kerefa-cream)] text-sm">
                            {msg.name}
                          </span>
                        </div>
                        <span className="text-xs text-[var(--kerefa-accent-muted)] flex items-center gap-1">
                          <Calendar size={12} />
                          {formatDate(msg.createdAt)}
                        </span>
                      </div>
                      <p className="text-[var(--kerefa-taupe)] text-sm leading-relaxed">
                        {msg.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
