import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  FolderOpen,
  Image as ImageIcon,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  Save,
  Settings,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/BrandLogo';
import { LogoManagerTab } from '@/components/admin/LogoManagerTab';
import { MediaLibraryTab } from '@/components/admin/MediaLibraryTab';
import { VisualManagerTab } from '@/components/admin/VisualManagerTab';
import {
  DEFAULT_PORTFOLIO_CONTENT,
  type EditablePortfolioContent,
  usePortfolioContent,
} from '@/context/PortfolioContentContext';

interface InquiryItem {
  id: string;
  referenceId: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  emailDelivered: boolean;
  status: 'new' | 'read' | 'replied';
  createdAt: string;
}

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';
const TOKEN_STORAGE_KEY = 'awal_admin_token';

export default function AdminPage() {
  const { content, refreshContent } = usePortfolioContent();
  const [token, setToken] = useState<string>(() => sessionStorage.getItem(TOKEN_STORAGE_KEY) ?? '');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [emailConfigured, setEmailConfigured] = useState(false);

  const [activeTab, setActiveTab] = useState<'inquiries' | 'content' | 'visual' | 'logos' | 'media'>('inquiries');
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'read' | 'replied'>('all');

  const [draft, setDraft] = useState<EditablePortfolioContent>(content);
  const [saveMessage, setSaveMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setDraft(content);
  }, [content]);

  const fetchInquiries = useCallback(
    async (activeToken: string) => {
      setInquiriesLoading(true);
      try {
        const res = await fetch(`${API_BASE_URL}/api/admin/inquiries`, {
          headers: { Authorization: `Bearer ${activeToken}` },
        });
        if (res.status === 401) {
          setAuthenticated(false);
          sessionStorage.removeItem(TOKEN_STORAGE_KEY);
          return;
        }
        const data = (await res.json()) as { success?: boolean; inquiries?: InquiryItem[] };
        if (data.success && Array.isArray(data.inquiries)) {
          setInquiries(data.inquiries);
        }
      } finally {
        setInquiriesLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (!token) return;
    fetch(`${API_BASE_URL}/api/admin/session`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { authenticated?: boolean; emailConfigured?: boolean } | null) => {
        if (data?.authenticated) {
          setAuthenticated(true);
          setEmailConfigured(Boolean(data.emailConfigured));
          fetchInquiries(token);
        } else {
          sessionStorage.removeItem(TOKEN_STORAGE_KEY);
          setToken('');
        }
      })
      .catch(() => {});
  }, [token, fetchInquiries]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { success?: boolean; token?: string; message?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.message ?? 'Invalid password.');
        return;
      }
      sessionStorage.setItem(TOKEN_STORAGE_KEY, data.token);
      setToken(data.token);
      setAuthenticated(true);
      setPassword('');
      fetchInquiries(data.token);
    } catch {
      setAuthError('Unable to reach backend server.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken('');
    setAuthenticated(false);
  };

  const handleInquiryStatus = async (id: string, status: InquiryItem['status']) => {
    const res = await fetch(`${API_BASE_URL}/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setInquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    const res = await fetch(`${API_BASE_URL}/api/admin/inquiries/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setInquiries((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleSaveContent = async () => {
    setSaving(true);
    setSaveMessage(null);
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/content`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content: draft }),
      });
      const data = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) {
        setSaveMessage({ type: 'err', text: data.message ?? 'Failed to save changes.' });
        return;
      }
      await refreshContent();
      setSaveMessage({ type: 'ok', text: 'All portfolio changes saved and published live.' });
    } catch {
      setSaveMessage({ type: 'err', text: 'Network error while saving content.' });
    } finally {
      setSaving(false);
    }
  };

  const filteredInquiries =
    statusFilter === 'all' ? inquiries : inquiries.filter((i) => i.status === statusFilter);

  if (!authenticated) {
    return (
      <section className="flex min-h-[85vh] items-center justify-center bg-[#071426] px-4 pt-28 pb-20 text-white">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md border border-[#AAB7C8]/20 bg-[#0B1D36]/90 p-7 sm:p-9"
        >
          <div className="flex items-center justify-between border-b border-[#AAB7C8]/15 pb-5">
            <div className="flex items-center gap-3">
              <BrandLogo size="sm" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#3987FF]">
                  Portfolio Control
                </p>
                <h1 className="text-lg font-semibold text-white">Admin Panel</h1>
              </div>
            </div>
            <Lock className="h-5 w-5 text-[#3987FF]" aria-hidden="true" />
          </div>

          <div className="mt-6">
            <label
              htmlFor="admin-password"
              className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#EAF3FF]"
            >
              Admin Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="mt-2 w-full border border-[#AAB7C8]/25 bg-[#071426] px-4 py-3 text-sm text-white placeholder-[#AAB7C8]/45 focus:border-[#3987FF] focus:outline-none"
            />
          </div>

          {authError && <p className="mt-3 text-xs text-rose-300">{authError}</p>}

          <button
            type="submit"
            disabled={authLoading}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#3987FF] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#153E75] disabled:opacity-60"
          >
            {authLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
            <span>Sign In</span>
          </button>

          <Link
            to="/"
            className="mt-5 inline-flex items-center gap-2 text-xs text-[#AAB7C8] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>
        </form>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#071426] px-4 pt-28 pb-20 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Top Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#AAB7C8]/15 pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3987FF]">
              Md. Awal Howlader · Control Center
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
              Portfolio Admin Panel
            </h1>
            <p className="mt-1 text-xs text-[#AAB7C8]">
              Email Alerts: {emailConfigured ? 'SMTP Active' : 'SMTP Not Configured (Saved in Inbox)'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 border border-[#AAB7C8]/25 px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#EAF3FF] hover:border-[#3987FF]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>View Site</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 border border-rose-400/35 px-4 py-2 text-xs uppercase tracking-[0.14em] text-rose-200 hover:bg-rose-500/15"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('inquiries')}
            className={`inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] ${
              activeTab === 'inquiries'
                ? 'border-[#3987FF] bg-[#3987FF] text-white'
                : 'border-[#AAB7C8]/25 bg-[#0B1D36] text-[#AAB7C8] hover:text-white'
            }`}
          >
            <Inbox className="h-4 w-4" />
            <span>Inquiries ({inquiries.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('content')}
            className={`inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] ${
              activeTab === 'content'
                ? 'border-[#3987FF] bg-[#3987FF] text-white'
                : 'border-[#AAB7C8]/25 bg-[#0B1D36] text-[#AAB7C8] hover:text-white'
            }`}
          >
            <Settings className="h-4 w-4" />
            <span>Content Editor</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('visual')}
            className={`inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] ${
              activeTab === 'visual'
                ? 'border-[#3987FF] bg-[#3987FF] text-white'
                : 'border-[#AAB7C8]/25 bg-[#0B1D36] text-[#AAB7C8] hover:text-white'
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            <span>Website Media &amp; Visuals</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('logos')}
            className={`inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] ${
              activeTab === 'logos'
                ? 'border-[#3987FF] bg-[#3987FF] text-white'
                : 'border-[#AAB7C8]/25 bg-[#0B1D36] text-[#AAB7C8] hover:text-white'
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            <span>Logo Manager</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('media')}
            className={`inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] ${
              activeTab === 'media'
                ? 'border-[#3987FF] bg-[#3987FF] text-white'
                : 'border-[#AAB7C8]/25 bg-[#0B1D36] text-[#AAB7C8] hover:text-white'
            }`}
          >
            <FolderOpen className="h-4 w-4" />
            <span>Media Library</span>
          </button>
        </div>

        {/* TAB 1: INQUIRIES INBOX */}
        {activeTab === 'inquiries' && (
          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {(['all', 'new', 'read', 'replied'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] ${
                      statusFilter === status
                        ? 'border-[#3987FF] bg-[#153E75] text-white'
                        : 'border-[#AAB7C8]/20 text-[#AAB7C8] hover:text-white'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => fetchInquiries(token)}
                className="inline-flex items-center gap-2 border border-[#AAB7C8]/25 px-3.5 py-1.5 text-xs text-[#EAF3FF] hover:border-[#3987FF]"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${inquiriesLoading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
            </div>

            {filteredInquiries.length === 0 ? (
              <div className="mt-6 border border-[#AAB7C8]/15 bg-[#0B1D36]/60 p-10 text-center text-sm text-[#AAB7C8]">
                No inquiries found in this view.
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {filteredInquiries.map((inq) => (
                  <article
                    key={inq.id}
                    className="border border-[#AAB7C8]/18 bg-[#0B1D36]/80 p-5 sm:p-6"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="border border-[#3987FF]/45 bg-[#3987FF]/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-[#EAF3FF]">
                            {inq.status}
                          </span>
                          <span className="font-mono text-xs text-[#3987FF]">{inq.referenceId}</span>
                          <span className="font-mono text-xs text-[#AAB7C8]">
                            {new Date(inq.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <h2 className="mt-3 text-lg font-semibold text-white">{inq.subject}</h2>
                        <p className="mt-1 text-sm text-[#EAF3FF]">
                          {inq.fullName} ·{' '}
                          <a href={`mailto:${inq.email}`} className="text-[#3987FF] hover:underline">
                            {inq.email}
                          </a>
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <a
                          href={`mailto:${inq.email}?subject=${encodeURIComponent(`Re: ${inq.subject}`)}`}
                          className="inline-flex items-center gap-1.5 border border-[#3987FF]/50 bg-[#153E75]/60 px-3 py-1.5 text-xs text-white hover:bg-[#3987FF]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Reply</span>
                        </a>
                        {inq.status !== 'read' && (
                          <button
                            type="button"
                            onClick={() => handleInquiryStatus(inq.id, 'read')}
                            className="border border-[#AAB7C8]/25 px-3 py-1.5 text-xs text-[#EAF3FF] hover:border-[#3987FF]"
                          >
                            Mark Read
                          </button>
                        )}
                        {inq.status !== 'replied' && (
                          <button
                            type="button"
                            onClick={() => handleInquiryStatus(inq.id, 'replied')}
                            className="border border-emerald-400/35 px-3 py-1.5 text-xs text-emerald-200 hover:bg-emerald-500/15"
                          >
                            Mark Replied
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDeleteInquiry(inq.id)}
                          aria-label="Delete inquiry"
                          className="border border-rose-400/35 px-3 py-1.5 text-xs text-rose-200 hover:bg-rose-500/15"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="mt-4 whitespace-pre-line border-t border-[#AAB7C8]/12 pt-4 text-sm leading-relaxed text-[#AAB7C8]">
                      {inq.message}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: WEBSITE CONTENT EDITOR */}
        {activeTab === 'content' && (
          <div className="mt-8 space-y-8">
            {/* Save Bar */}
            <div className="sticky top-20 z-30 flex flex-wrap items-center justify-between gap-4 border border-[#3987FF]/40 bg-[#0B1D36]/95 p-4 backdrop-blur-md">
              <div className="text-xs text-[#AAB7C8]">
                {saveMessage ? (
                  <span
                    className={`inline-flex items-center gap-2 font-medium ${
                      saveMessage.type === 'ok' ? 'text-emerald-300' : 'text-rose-300'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {saveMessage.text}
                  </span>
                ) : (
                  'Edit any section below and click Save All Changes to update the live website.'
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setDraft(DEFAULT_PORTFOLIO_CONTENT)}
                  className="border border-[#AAB7C8]/25 px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#AAB7C8] hover:text-white"
                >
                  Reset Defaults
                </button>
                <button
                  type="button"
                  onClick={handleSaveContent}
                  disabled={saving}
                  className="inline-flex items-center gap-2 bg-[#3987FF] px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#153E75] disabled:opacity-60"
                >
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  <span>Save All Changes</span>
                </button>
              </div>
            </div>

            {/* 1. Personal & Contact Info */}
            <div className="border border-[#AAB7C8]/18 bg-[#0B1D36]/75 p-6">
              <h2 className="text-lg font-semibold text-white">1. Personal, Hero &amp; Contact Info</h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {(
                  [
                    ['fullName', 'Full Name'],
                    ['subtitle', 'Hero Subtitle'],
                    ['primaryRoleLine', 'Primary Role Line'],
                    ['phoneDisplay', 'Phone Number'],
                    ['email', 'Email Address'],
                    ['website', 'Website URL'],
                    ['facebook', 'Facebook URL'],
                    ['institutionName', 'Institution Name'],
                  ] as const
                ).map(([field, label]) => (
                  <div key={field}>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#AAB7C8]">
                      {label}
                    </label>
                    <input
                      type="text"
                      value={draft.personalInfo[field]}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, [field]: e.target.value },
                        }))
                      }
                      className="mt-1.5 w-full border border-[#AAB7C8]/25 bg-[#071426] px-3.5 py-2.5 text-sm text-white focus:border-[#3987FF] focus:outline-none"
                    />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#AAB7C8]">
                    Hero Introduction
                  </label>
                  <textarea
                    rows={2}
                    value={draft.personalInfo.heroIntro}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, heroIntro: e.target.value },
                      }))
                    }
                    className="mt-1.5 w-full border border-[#AAB7C8]/25 bg-[#071426] px-3.5 py-2.5 text-sm text-white focus:border-[#3987FF] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#AAB7C8]">
                    Address
                  </label>
                  <input
                    type="text"
                    value={draft.personalInfo.address}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, address: e.target.value },
                      }))
                    }
                    className="mt-1.5 w-full border border-[#AAB7C8]/25 bg-[#071426] px-3.5 py-2.5 text-sm text-white focus:border-[#3987FF] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* 2. About Section */}
            <div className="border border-[#AAB7C8]/18 bg-[#0B1D36]/75 p-6">
              <h2 className="text-lg font-semibold text-white">2. About Section</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#AAB7C8]">
                    Heading Prefix
                  </label>
                  <input
                    type="text"
                    value={draft.aboutContent.headingPrefix}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        aboutContent: { ...prev.aboutContent, headingPrefix: e.target.value },
                      }))
                    }
                    className="mt-1.5 w-full border border-[#AAB7C8]/25 bg-[#071426] px-3.5 py-2.5 text-sm text-white focus:border-[#3987FF] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#AAB7C8]">
                    Heading Emphasis
                  </label>
                  <input
                    type="text"
                    value={draft.aboutContent.headingEmphasis}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        aboutContent: { ...prev.aboutContent, headingEmphasis: e.target.value },
                      }))
                    }
                    className="mt-1.5 w-full border border-[#AAB7C8]/25 bg-[#071426] px-3.5 py-2.5 text-sm text-white focus:border-[#3987FF] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#AAB7C8]">
                    Lead Paragraph
                  </label>
                  <textarea
                    rows={3}
                    value={draft.aboutContent.leadParagraph}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        aboutContent: { ...prev.aboutContent, leadParagraph: e.target.value },
                      }))
                    }
                    className="mt-1.5 w-full border border-[#AAB7C8]/25 bg-[#071426] px-3.5 py-2.5 text-sm text-white focus:border-[#3987FF] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* 3. Education */}
            <div className="border border-[#AAB7C8]/18 bg-[#0B1D36]/75 p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">3. Education Timeline</h2>
                <button
                  type="button"
                  onClick={() =>
                    setDraft((prev) => ({
                      ...prev,
                      educationItems: [
                        ...prev.educationItems,
                        {
                          id: `edu-${Date.now()}`,
                          index: String(prev.educationItems.length + 1).padStart(2, '0'),
                          level: 'New Degree / Milestone',
                          institution: 'Institution Name',
                          description: 'Description...',
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1.5 border border-[#3987FF]/50 px-3 py-1.5 text-xs text-white hover:bg-[#3987FF]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Item</span>
                </button>
              </div>
              <div className="mt-4 space-y-4">
                {draft.educationItems.map((edu, idx) => (
                  <div key={edu.id} className="grid grid-cols-1 gap-3 border border-[#AAB7C8]/15 p-4 sm:grid-cols-2">
                    <input
                      type="text"
                      value={edu.level}
                      onChange={(e) =>
                        setDraft((prev) => {
                          const next = [...prev.educationItems];
                          next[idx] = { ...next[idx], level: e.target.value };
                          return { ...prev, educationItems: next };
                        })
                      }
                      placeholder="Degree / Level"
                      className="border border-[#AAB7C8]/25 bg-[#071426] px-3 py-2 text-sm text-white"
                    />
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) =>
                        setDraft((prev) => {
                          const next = [...prev.educationItems];
                          next[idx] = { ...next[idx], institution: e.target.value };
                          return { ...prev, educationItems: next };
                        })
                      }
                      placeholder="Institution"
                      className="border border-[#AAB7C8]/25 bg-[#071426] px-3 py-2 text-sm text-white"
                    />
                    <textarea
                      rows={2}
                      value={edu.description}
                      onChange={(e) =>
                        setDraft((prev) => {
                          const next = [...prev.educationItems];
                          next[idx] = { ...next[idx], description: e.target.value };
                          return { ...prev, educationItems: next };
                        })
                      }
                      className="border border-[#AAB7C8]/25 bg-[#071426] px-3 py-2 text-sm text-white sm:col-span-2"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Training Programs */}
            <div className="border border-[#AAB7C8]/18 bg-[#0B1D36]/75 p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">4. Training Programs</h2>
                <button
                  type="button"
                  onClick={() =>
                    setDraft((prev) => ({
                      ...prev,
                      trainingPrograms: [
                        ...prev.trainingPrograms,
                        {
                          id: `prog-${Date.now()}`,
                          code: `PRG-0${prev.trainingPrograms.length + 1}`,
                          title: 'New Program',
                          durationOrLevel: 'Duration / Track',
                          category: 'professional',
                          overview: 'Program overview...',
                          focusAreas: ['Core Skill 1', 'Core Skill 2'],
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1.5 border border-[#3987FF]/50 px-3 py-1.5 text-xs text-white hover:bg-[#3987FF]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Program</span>
                </button>
              </div>
              <div className="mt-4 space-y-4">
                {draft.trainingPrograms.map((prog, idx) => (
                  <div key={prog.id} className="grid grid-cols-1 gap-3 border border-[#AAB7C8]/15 p-4 sm:grid-cols-3">
                    <input
                      type="text"
                      value={prog.title}
                      onChange={(e) =>
                        setDraft((prev) => {
                          const next = [...prev.trainingPrograms];
                          next[idx] = { ...next[idx], title: e.target.value };
                          return { ...prev, trainingPrograms: next };
                        })
                      }
                      placeholder="Program Title"
                      className="border border-[#AAB7C8]/25 bg-[#071426] px-3 py-2 text-sm text-white"
                    />
                    <input
                      type="text"
                      value={prog.durationOrLevel}
                      onChange={(e) =>
                        setDraft((prev) => {
                          const next = [...prev.trainingPrograms];
                          next[idx] = { ...next[idx], durationOrLevel: e.target.value };
                          return { ...prev, trainingPrograms: next };
                        })
                      }
                      placeholder="Duration / Level"
                      className="border border-[#AAB7C8]/25 bg-[#071426] px-3 py-2 text-sm text-white"
                    />
                    <select
                      value={prog.category}
                      onChange={(e) =>
                        setDraft((prev) => {
                          const next = [...prev.trainingPrograms];
                          next[idx] = {
                            ...next[idx],
                            category: e.target.value as 'professional' | 'academic',
                          };
                          return { ...prev, trainingPrograms: next };
                        })
                      }
                      className="border border-[#AAB7C8]/25 bg-[#071426] px-3 py-2 text-sm text-white"
                    >
                      <option value="professional">Career &amp; Digital Skills</option>
                      <option value="academic">Academic ICT</option>
                    </select>
                    <textarea
                      rows={2}
                      value={prog.overview}
                      onChange={(e) =>
                        setDraft((prev) => {
                          const next = [...prev.trainingPrograms];
                          next[idx] = { ...next[idx], overview: e.target.value };
                          return { ...prev, trainingPrograms: next };
                        })
                      }
                      className="border border-[#AAB7C8]/25 bg-[#071426] px-3 py-2 text-sm text-white sm:col-span-3"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {/* TAB 3: WEBSITE MEDIA & VISUAL MANAGER */}
        {activeTab === 'visual' && (
          <div className="mt-8 space-y-6">
            <div className="sticky top-20 z-30 flex flex-wrap items-center justify-between gap-4 border border-[#3987FF]/40 bg-[#0B1D36]/95 p-4 backdrop-blur-md">
              <div className="text-xs text-[#AAB7C8]">
                {saveMessage ? (
                  <span
                    className={`inline-flex items-center gap-2 font-medium ${
                      saveMessage.type === 'ok' ? 'text-emerald-300' : 'text-rose-300'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {saveMessage.text}
                  </span>
                ) : (
                  'Publish Changes to apply updated images and brand colors to the live website.'
                )}
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setDraft(content)}
                  className="border border-[#AAB7C8]/25 px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#AAB7C8] hover:text-white"
                >
                  Cancel Changes
                </button>
                <button
                  type="button"
                  onClick={handleSaveContent}
                  disabled={saving}
                  className="inline-flex items-center gap-2 bg-[#3987FF] px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#153E75] disabled:opacity-60"
                >
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  <span>Publish Changes</span>
                </button>
              </div>
            </div>

            <VisualManagerTab draft={draft} token={token} onUpdateDraft={setDraft} />
          </div>
        )}

        {/* TAB 4: LOGO MANAGER */}
        {activeTab === 'logos' && (
          <div className="mt-8 space-y-6">
            <div className="sticky top-20 z-30 flex flex-wrap items-center justify-between gap-4 border border-[#3987FF]/40 bg-[#0B1D36]/95 p-4 backdrop-blur-md">
              <div className="text-xs text-[#AAB7C8]">
                {saveMessage ? (
                  <span
                    className={`inline-flex items-center gap-2 font-medium ${
                      saveMessage.type === 'ok' ? 'text-emerald-300' : 'text-rose-300'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {saveMessage.text}
                  </span>
                ) : (
                  'Publish Changes to update Header & Footer logos across all devices.'
                )}
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setDraft(content)}
                  className="border border-[#AAB7C8]/25 px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#AAB7C8] hover:text-white"
                >
                  Cancel Changes
                </button>
                <button
                  type="button"
                  onClick={handleSaveContent}
                  disabled={saving}
                  className="inline-flex items-center gap-2 bg-[#3987FF] px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#153E75] disabled:opacity-60"
                >
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  <span>Publish Changes</span>
                </button>
              </div>
            </div>

            <LogoManagerTab draft={draft} token={token} onUpdateDraft={setDraft} />
          </div>
        )}

        {/* TAB 5: MEDIA LIBRARY */}
        {activeTab === 'media' && (
          <div className="mt-8">
            <MediaLibraryTab token={token} draft={draft} />
          </div>
        )}
      </div>
    </section>
  );
}
