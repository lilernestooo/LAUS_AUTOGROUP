import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import * as api from '../api/newsApi';
import useAutoRefresh from '../hooks/useAutoRefresh';
import logo from '../assets/logo/LAG_WhiteRed_Logo.png';
import eagle from '../assets/logo/eagle-logo.png';

const EMPTY = {
    post_id: '', post_title: '', post_name: '', post_category: '', post_status: 'draft', comment_status: 'open',
    post_date: '', hero_image_link: '', post_excerpt: '', post_content: '',
};
const toInput = (s) => (s ? s.replace(' ', 'T').slice(0, 16) : '');   // DB -> <input type="datetime-local">
const toDb = (s) => (s ? `${s.replace('T', ' ')}:00` : undefined);      // <input> -> DB
const fmtDate = (s) =>
    s ? new Date(s.replace(' ', 'T')).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '';

// Shared Tailwind class strings
const ui = {
    card: 'rounded-lg border border-gray-200 bg-white p-5 shadow-sm',
    h2: 'mb-4 text-base font-semibold text-gray-900',
    label: 'flex flex-col gap-1.5 text-[13px] font-medium text-gray-600',
    input: 'rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#c00] focus:outline-none focus:ring-2 focus:ring-[#c00]/20',
    btn: 'cursor-pointer rounded-md bg-[#c00] px-4 py-2.5 text-sm font-medium text-white transition duration-200 hover:bg-[#a00] hover:shadow-md active:scale-95 disabled:cursor-default disabled:opacity-50',
    ghost: 'cursor-pointer rounded-md border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition duration-200 hover:bg-gray-100 active:scale-95 disabled:cursor-default disabled:opacity-50',
    link: 'cursor-pointer px-2 text-sm font-medium text-blue-700 hover:underline',
    err: 'mb-4 rounded-md bg-red-100 px-3.5 py-2.5 text-sm text-red-800',
    grid: 'grid grid-cols-1 gap-3.5 sm:grid-cols-2',
};
const pill = { publish: 'bg-green-100 text-green-800', draft: 'bg-yellow-100 text-yellow-800' };

/* ---------- icons (inline, no library) ---------- */
const ICONS = {
    home: 'M3 12l9-9 9 9M5 10v10h14V10',
    posts: 'M4 6h16M4 12h16M4 18h10',
    comments: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
    user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    plus: 'M12 5v14M5 12h14',
    logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
    menu: 'M4 6h16M4 12h16M4 18h16',
    back: 'M19 12H5M11 6l-6 6 6 6',
    check: 'M5 13l4 4L19 7',
    draft: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
    chevron: 'M15 6l-6 6 6 6',
    arrow: 'M5 12h14M13 6l6 6-6 6',
};
function Icon({ name, size = 18, className = '' }) {
    return (
        <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d={ICONS[name]} />
        </svg>
    );
}

/* small keyframes used by the page (view fade-in) */
const CSS = `
@keyframes adminFadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
.admin-fade { animation: adminFadeUp .4s ease-out both; }
@media (prefers-reduced-motion: reduce) { .admin-fade { animation: none; } }
`;

/* ================= Page ================= */
export default function AdminPage() {
    // Session is kept in sessionStorage; an expired token is caught by the first request (401)
    const [admin, setAdmin] = useState(() => (api.getToken() ? api.getAdmin() : null));

    return (
        <>
            <style>{CSS}</style>
            {admin ? <Dashboard admin={admin} onLogout={() => setAdmin(null)} /> : <Login onLogin={setAdmin} />}
        </>
    );
}

/* ================= Login ================= */
function Login({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        setBusy(true); setError('');
        try {
            const r = await api.login(username, password);
            api.saveSession(r.token, r.admin);
            onLogin(r.admin);
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gray-200 px-4">
            <form className="admin-fade relative w-[400px] max-w-full overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-black/5" onSubmit={submit}>
                <div className="border-b-4 border-[#c00] bg-black px-6 py-6 text-center">
                    <img src={logo} alt="LausAutoGroup" className="mx-auto h-14 w-auto" />
                    <p className="mt-3 text-[11px] font-bold tracking-[0.3em] text-white/60 uppercase">Admin login</p>
                </div>
                <div className="flex flex-col gap-3.5 p-6">
                    {error && <div className={ui.err}>{error}</div>}
                    <label className={ui.label}>Username
                        <input className={ui.input} value={username} onChange={(e) => setUsername(e.target.value)} autoFocus autoComplete="username" />
                    </label>
                    <label className={ui.label}>Password
                        <input className={ui.input} type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
                    </label>
                    <button className={ui.btn} disabled={busy || !username || !password}>{busy ? 'Signing in…' : 'Sign in'}</button>
                </div>
            </form>
        </div>
    );
}

/* ================= Dashboard shell ================= */
const NAV = [
    { id: 'overview', label: 'Overview', icon: 'home' },
    { id: 'posts', label: 'Posts', icon: 'posts' },
    { id: 'comments', label: 'Comments', icon: 'comments' },
    { id: 'account', label: 'Account', icon: 'user' },
];

function Dashboard({ admin, onLogout }) {
    const [view, setView] = useState('overview'); // overview | posts | editor | comments | account
    const [menu, setMenu] = useState(false);       // mobile drawer
    const [collapsed, setCollapsed] = useState(() => {
        try { return localStorage.getItem('adminSidebarCollapsed') === '1'; } catch { return false; }
    });

    const [posts, setPosts] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);
    const [stats, setStats] = useState({ published: null, drafts: null, pending: null, pendingItems: [] });
    const [form, setForm] = useState(EMPTY);
    const [gallery, setGallery] = useState([]);
    const [newImg, setNewImg] = useState('');
    const [msg, setMsg] = useState(null);
    const [busy, setBusy] = useState(false);
    const [uploading, setUploading] = useState(false);

    const logoutRef = useRef(onLogout);
    logoutRef.current = onLogout;

    const toggleSidebar = () => {
        setCollapsed((c) => {
            const next = !c;
            try { localStorage.setItem('adminSidebarCollapsed', next ? '1' : '0'); } catch { /* ignore */ }
            return next;
        });
    };

    const handle = useCallback((e) => {
        if (e.status === 401) { api.clearSession(); logoutRef.current(); }   // token expired or invalid
        else setMsg({ type: 'error', text: e.message });
    }, []);

    const uploadHero = async ([file]) => {
        setUploading(true); setMsg(null);
        try {
            const url = await api.uploadImage(file);
            setForm((f) => ({ ...f, hero_image_link: url })); // saved with the post when you click Save
        } catch (e) { handle(e); } finally { setUploading(false); }
    };

    const uploadGallery = async (files) => {
        setUploading(true); setMsg(null);
        try {
            for (const f of files) {
                const url = await api.uploadImage(f);
                await api.addGalleryImage(Number(form.post_id), url);
            }
            setGallery((await api.fetchGallery(form.post_id, true)).data);
        } catch (e) { handle(e); } finally { setUploading(false); }
    };

    const loadPosts = useCallback(async (p = 1) => {
        try {
            const r = await api.fetchPosts({ page: p, limit: 10, status: 'all' }, true);
            setPosts(r.data); setPage(r.page); setTotalPages(r.total_pages); setTotal(r.total);
        } catch (e) { handle(e); }
    }, [handle]);

    // numbers for the overview cards (a failed call just shows "—")
    const loadStats = useCallback(async () => {
        const [pub, dra, pen] = await Promise.allSettled([
            api.fetchPosts({ page: 1, limit: 1, status: 'publish' }, true),
            api.fetchPosts({ page: 1, limit: 1, status: 'draft' }, true),
            api.fetchPendingComments('pending'),
        ]);
        setStats({
            published: pub.status === 'fulfilled' ? pub.value.total : null,
            drafts: dra.status === 'fulfilled' ? dra.value.total : null,
            pending: pen.status === 'fulfilled' ? pen.value.data.length : null,
            pendingItems: pen.status === 'fulfilled' ? pen.value.data : [],
        });
    }, []);

    useEffect(() => { loadPosts(1); loadStats(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
    useAutoRefresh(() => loadPosts(page), 30000); // stays on the page you are viewing
    useAutoRefresh(loadStats, 30000);

    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

    const edit = async (post_id) => {
        setMsg(null);
        try {
            const [d, g] = await Promise.all([api.fetchPost(post_id, true), api.fetchGallery(post_id, true)]);
            const f = Object.fromEntries(Object.keys(EMPTY).map((k) => [k, d.data[k] ?? '']));
            setForm({ ...f, post_date: toInput(d.data.post_date) });
            setGallery(g.data);
            setView('editor');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (e) { handle(e); }
    };

    const startNew = () => { setForm(EMPTY); setGallery([]); setNewImg(''); setMsg(null); setView('editor'); setMenu(false); };
    const resetForm = () => { setForm(EMPTY); setGallery([]); setNewImg(''); };

    const save = async (e) => {
        e.preventDefault();
        if (!form.post_title.trim()) return setMsg({ type: 'error', text: 'Title is required.' });
        setBusy(true); setMsg(null);
        const payload = {
            post_title: form.post_title.trim(),
            post_name: form.post_name || undefined,
            post_category: form.post_category,
            post_status: form.post_status,
            comment_status: form.comment_status,
            post_date: toDb(form.post_date),
            hero_image_link: form.hero_image_link,
            post_excerpt: form.post_excerpt,
            post_content: form.post_content,
        };
        try {
            if (form.post_id) {
                await api.updatePost({ post_id: Number(form.post_id), ...payload });
                await edit(form.post_id);
                setMsg({ type: 'ok', text: 'Post updated.' });
            } else {
                const r = await api.createPost(payload);
                await edit(r.post_id);
                setMsg({ type: 'ok', text: `Post created (ID ${r.post_id}). You can add gallery images now.` });
            }
            loadPosts(page); loadStats();
        } catch (err) { handle(err); } finally { setBusy(false); }
    };

    const remove = async (p) => {
        if (!window.confirm(`Delete "${p.post_title}" and its gallery images?`)) return;
        try {
            await api.deletePost(p.post_id);
            if (String(form.post_id) === String(p.post_id)) resetForm();
            setMsg({ type: 'ok', text: 'Post deleted.' });
            loadPosts(page); loadStats();
        } catch (e) { handle(e); }
    };

    const approvePending = async (c) => {
        try {
            await api.approveComment(c.post_id, c.comment_id);
            setMsg({ type: 'ok', text: 'Comment approved.' });
            loadStats();
        } catch (e) { handle(e); }
    };

    const addImage = async () => {
        if (!newImg.trim()) return;
        try {
            await api.addGalleryImage(Number(form.post_id), newImg.trim());
            setNewImg('');
            setGallery((await api.fetchGallery(form.post_id, true)).data);
        } catch (e) { handle(e); }
    };

    const removeImage = async (id) => {
        try {
            await api.deleteGalleryImage(id);
            setGallery((g) => g.filter((x) => x.gallery_id !== id));
        } catch (e) { handle(e); }
    };

    const signOut = async () => {
        try { await api.logout(); } catch { /* ignore */ }
        api.clearSession();
        onLogout();
    };

    const go = (id) => { setView(id); setMenu(false); setMsg(null); window.scrollTo({ top: 0 }); };
    const activeNav = view === 'editor' ? 'posts' : view;
    const titles = {
        overview: 'Overview',
        posts: 'Posts',
        editor: form.post_id ? `Edit post #${form.post_id}` : 'New post',
        comments: 'Comments',
        account: 'Account',
    };
    const name = admin.display_name || admin.username;
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <div className="flex min-h-screen bg-gray-100 text-gray-900">
            {/* ================= SIDEBAR ================= */}
            {menu && <div className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden" onClick={() => setMenu(false)} />}

            <aside
                className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col bg-gradient-to-b from-lag-dark via-lag-dark to-black text-white shadow-2xl transition-all duration-300 ease-in-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${menu ? 'translate-x-0' : '-translate-x-full'} ${collapsed ? 'lg:w-[78px]' : 'lg:w-64'}`}
            >
                {/* red glow at the bottom */}
                <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[#c00]/25 blur-3xl" />
                </div>

                {/* logo row: same height open or shrunk */}
                <div
                    className={`relative flex h-[84px] shrink-0 items-center border-b border-white/10 ${collapsed ? 'lg:justify-center' : 'pl-6'}`}
                >
                    <button
                        type="button"
                        onClick={() => go('overview')}
                        className="cursor-pointer"
                        aria-label="LausAutoGroup admin home"
                    >
                        {/* shrunk: just the eagle, no container */}
                        {collapsed && (
                            <img
                                src={eagle}
                                alt="LausAutoGroup"
                                className="hidden h-12 w-12 object-contain transition duration-300 hover:scale-110 lg:block"
                            />
                        )}
                        {/* open: the full logo */}
                        <img
                            src={logo}
                            alt="LausAutoGroup"
                            className={`h-12 w-auto transition duration-300 hover:scale-105 ${collapsed ? 'lg:hidden' : ''}`}
                        />
                    </button>

                    {/* arrow: always on the sidebar edge, level with the logo (desktop only) */}
                    <button
                        type="button"
                        onClick={toggleSidebar}
                        aria-label={collapsed ? 'Open sidebar' : 'Shrink sidebar'}
                        title={collapsed ? 'Open sidebar' : 'Shrink sidebar'}
                        className="absolute top-1/2 -right-3 z-50 hidden h-6 w-6 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-lag-dark text-white shadow-lg ring-1 ring-white/15 transition duration-200 hover:scale-110 hover:bg-[#c00] hover:ring-[#c00] lg:grid"
                    >
                        <Icon name="chevron" size={14} className={`transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`} />
                    </button>
                </div>

                {/* nav */}
                <nav className="relative flex-1 space-y-1.5 p-3">
                    {!collapsed && (
                        <p className="px-3 pt-2 pb-1 text-[10px] font-bold tracking-[0.3em] text-white/40 uppercase">Menu</p>
                    )}
                    {NAV.map((n) => {
                        const active = activeNav === n.id;
                        const badge = n.id === 'comments' && stats.pending > 0 ? stats.pending : null;
                        return (
                            <button
                                key={n.id}
                                type="button"
                                onClick={() => go(n.id)}
                                className={`group/nav relative flex w-full cursor-pointer items-center gap-3 rounded-lg border-l-4 py-2.5 text-left text-sm font-medium transition-all duration-200 ${collapsed ? 'lg:justify-center lg:px-0' : 'px-3'} ${active
                                    ? 'border-[#c00] bg-gradient-to-r from-[#c00]/30 to-transparent text-white'
                                    : 'border-transparent text-white/70 hover:translate-x-1 hover:bg-white/10 hover:text-white'
                                    } ${collapsed && !active ? 'lg:hover:translate-x-0' : ''}`}
                            >
                                <span className="relative">
                                    <Icon name={n.icon} size={20} className="transition-transform duration-200 group-hover/nav:scale-125" />
                                    {badge && collapsed && (
                                        <span className="absolute -top-1 -right-1 hidden h-2.5 w-2.5 rounded-full bg-[#c00] ring-2 ring-lag-dark lg:block" />
                                    )}
                                </span>
                                <span className={`flex-1 whitespace-nowrap ${collapsed ? 'lg:hidden' : ''}`}>{n.label}</span>
                                {badge && (
                                    <span className={`rounded-full bg-[#c00] px-2 py-0.5 text-[11px] font-bold text-white ${collapsed ? 'lg:hidden' : ''}`}>{badge}</span>
                                )}

                                {/* tooltip when the sidebar is shrunk */}
                                {collapsed && (
                                    <span
                                        role="tooltip"
                                        className="pointer-events-none absolute top-1/2 left-full z-50 ml-4 hidden -translate-y-1/2 -translate-x-2 rounded-md bg-black px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white opacity-0 shadow-xl transition duration-200 group-hover/nav:translate-x-0 group-hover/nav:opacity-100 lg:block"
                                    >
                                        {n.label}{badge ? ` (${badge})` : ''}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </nav>

                {/* user + logout */}
                <div className="relative border-t border-white/10 p-3">
                    <div className={`mb-2 flex items-center gap-3 rounded-lg bg-white/5 p-2.5 ${collapsed ? 'lg:justify-center lg:p-2' : ''}`}>
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#c00] text-sm font-bold text-white uppercase ring-2 ring-white/20">{name.slice(0, 1)}</span>
                        <span className={`min-w-0 ${collapsed ? 'lg:hidden' : ''}`}>
                            <span className="block truncate text-sm font-semibold">{name}</span>
                            <span className="block text-[11px] text-white/50">Administrator</span>
                        </span>
                    </div>
                    <button
                        type="button"
                        onClick={signOut}
                        className={`group/out relative flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/70 transition-all duration-200 hover:bg-[#c00] hover:text-white ${collapsed ? 'lg:justify-center lg:px-0' : ''}`}
                    >
                        <Icon name="logout" size={20} className="transition-transform duration-200 group-hover/out:translate-x-0.5" />
                        <span className={collapsed ? 'lg:hidden' : ''}>Log out</span>
                        {collapsed && (
                            <span role="tooltip" className="pointer-events-none absolute top-1/2 left-full z-50 ml-4 hidden -translate-y-1/2 -translate-x-2 rounded-md bg-black px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white opacity-0 shadow-xl transition duration-200 group-hover/out:translate-x-0 group-hover/out:opacity-100 lg:block">
                                Log out
                            </span>
                        )}
                    </button>
                </div>
            </aside>

            {/* ================= MAIN ================= */}
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-gray-200 bg-white/90 px-4 py-3 backdrop-blur sm:px-6">
                    <div className="flex items-center gap-3">
                        <button type="button" onClick={() => setMenu(true)} aria-label="Open menu" className="cursor-pointer rounded-md p-2 text-gray-600 transition hover:bg-gray-100 lg:hidden">
                            <Icon name="menu" size={22} />
                        </button>
                        <div>
                            <p className="hidden text-[11px] font-semibold tracking-[0.2em] text-gray-400 uppercase sm:block">Admin / {titles[view]}</p>
                            <h1 className="text-lg leading-tight font-semibold sm:text-xl">{titles[view]}</h1>
                        </div>
                    </div>
                </header>

                <main className="mx-auto w-full max-w-[1200px] flex-1 p-4 sm:p-6">
                    <Toast msg={msg} onClose={() => setMsg(null)} />

                    {/* key: the fade-in replays on every view change */}
                    <div key={view} className="admin-fade">
                        {/* ---------- OVERVIEW ---------- */}
                        {view === 'overview' && (
                            <div className="space-y-6">
                                {/* welcome banner */}
                                <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-black via-lag-dark to-[#4a0f0f] p-6 text-white shadow-lg sm:p-8">
                                    <div aria-hidden className="pointer-events-none absolute -top-20 -right-10 h-64 w-64 rounded-full bg-[#c00]/30 blur-3xl" />
                                    <div aria-hidden className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-white/5 blur-3xl" />
                                    <p className="relative text-[11px] font-bold tracking-[0.3em] text-[#ff4d4d] uppercase">{today}</p>
                                    <h2 className="relative mt-2 text-2xl font-bold sm:text-3xl">{greeting}, {name}!</h2>
                                    <p className="relative mt-2 max-w-xl text-sm text-white/70">
                                        {stats.pending > 0
                                            ? `You have ${stats.pending} comment${stats.pending === 1 ? '' : 's'} waiting for review.`
                                            : 'Everything is up to date. Ready to publish something new?'}
                                    </p>
                                    <div className="relative mt-5 flex flex-wrap gap-2.5">
                                        <button type="button" onClick={startNew} className="group inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#c00] px-4 py-2.5 text-sm font-semibold transition duration-200 hover:bg-[#e00] hover:shadow-lg hover:shadow-[#c00]/40 active:scale-95">
                                            <Icon name="plus" size={16} /> New post
                                        </button>
                                        <button type="button" onClick={() => go('comments')} className="group inline-flex cursor-pointer items-center gap-2 rounded-md border border-white/30 bg-white/5 px-4 py-2.5 text-sm font-semibold transition duration-200 hover:bg-white/15 active:scale-95">
                                            Review comments <Icon name="arrow" size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                                        </button>
                                    </div>
                                </div>

                                {/* stat cards */}
                                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                                    <StatCard label="Total posts" value={total} icon="posts" tone="bg-gray-800" bar="border-gray-800" />
                                    <StatCard label="Published" value={stats.published} icon="check" tone="bg-green-600" bar="border-green-600" />
                                    <StatCard label="Drafts" value={stats.drafts} icon="draft" tone="bg-yellow-500" bar="border-yellow-500" />
                                    <StatCard label="Pending comments" value={stats.pending} icon="comments" tone="bg-[#c00]" bar="border-[#c00]" onClick={() => go('comments')} />
                                </div>

                                <div className="grid gap-6 lg:grid-cols-3">
                                    {/* recent posts */}
                                    <div className={`${ui.card} lg:col-span-2`}>
                                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                                            <h2 className="text-base font-semibold">Recent posts</h2>
                                            <button type="button" className={`${ui.ghost} !px-3 !py-1.5 text-xs`} onClick={() => go('posts')}>View all</button>
                                        </div>
                                        <ul className="divide-y divide-gray-100">
                                            {posts.slice(0, 5).map((p) => (
                                                <li key={p.post_id} className="group -mx-2 flex items-center gap-3 rounded-md px-2 py-3 transition-colors hover:bg-red-50/50">
                                                    <Thumb src={p.hero_image_link} />
                                                    <div className="min-w-0 flex-1">
                                                        <p className="truncate text-sm font-medium text-gray-900 transition-colors group-hover:text-[#c00]" title={p.post_title}>{p.post_title}</p>
                                                        <p className="text-xs text-gray-500">{p.post_category || 'No category'} · {fmtDate(p.post_date)}</p>
                                                    </div>
                                                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${pill[p.post_status] || 'bg-gray-100 text-gray-700'}`}>{p.post_status}</span>
                                                    <button type="button" onClick={() => edit(p.post_id)} className="cursor-pointer rounded-md border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-700 transition hover:border-[#c00] hover:text-[#c00]">Edit</button>
                                                </li>
                                            ))}
                                            {posts.length === 0 && <li className="py-8 text-center text-sm text-gray-500">No posts yet.</li>}
                                        </ul>
                                    </div>

                                    {/* right column: split + pending comments */}
                                    <div className="space-y-6">
                                        <SplitCard published={stats.published} drafts={stats.drafts} />

                                        <div className={ui.card}>
                                            <div className="mb-3 flex items-center justify-between">
                                                <h2 className="text-base font-semibold">Needs review</h2>
                                                {stats.pending > 0 && <span className="rounded-full bg-[#c00] px-2 py-0.5 text-[11px] font-bold text-white">{stats.pending}</span>}
                                            </div>
                                            {stats.pendingItems.length === 0 ? (
                                                <p className="py-4 text-center text-sm text-gray-500">No comments waiting.</p>
                                            ) : (
                                                <ul className="space-y-3">
                                                    {stats.pendingItems.slice(0, 3).map((c) => (
                                                        <li key={`${c.post_id}-${c.comment_id}`} className="rounded-md border border-gray-200 p-3 text-sm transition hover:border-[#c00]/40 hover:shadow-sm">
                                                            <p className="text-xs font-semibold text-gray-800">{c.author_name}</p>
                                                            <p className="mt-0.5 line-clamp-2 text-gray-600">{c.comment_text}</p>
                                                            <button type="button" onClick={() => approvePending(c)} className="mt-2 cursor-pointer text-xs font-semibold text-[#c00] hover:underline">Approve</button>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ---------- POSTS ---------- */}
                        {view === 'posts' && (
                            <PostsTable
                                posts={posts}
                                page={page}
                                totalPages={totalPages}
                                total={total}
                                limit={10}
                                editingId={form.post_id}
                                onNew={startNew}
                                onEdit={edit}
                                onDelete={remove}
                                onPage={loadPosts}
                            />
                        )}

                        {/* ---------- EDITOR ---------- */}
                        {view === 'editor' && (
                            <div className="space-y-5">
                                <form onSubmit={save} className="space-y-5">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <button type="button" onClick={() => go('posts')} className="group inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-[#c00]">
                                            <Icon name="back" size={16} className="transition-transform duration-200 group-hover:-translate-x-1" /> Back to posts
                                        </button>
                                        <div className="flex gap-2">
                                            {form.post_id && <button type="button" className={ui.ghost} onClick={startNew}>+ New post</button>}
                                            <button className={ui.btn} disabled={busy}>{busy ? 'Saving…' : form.post_id ? 'Save changes' : 'Create post'}</button>
                                        </div>
                                    </div>

                                    <div className="grid gap-5 lg:grid-cols-3">
                                        {/* main fields */}
                                        <div className={`${ui.card} space-y-3.5 lg:col-span-2`}>
                                            <label className={ui.label}>Title *
                                                <input className={ui.input} value={form.post_title} onChange={set('post_title')} />
                                            </label>
                                            <label className={ui.label}>Excerpt
                                                <textarea className={ui.input} rows="3" value={form.post_excerpt} onChange={set('post_excerpt')} />
                                            </label>
                                            <label className={ui.label}>Content
                                                <textarea className={ui.input} rows="14" value={form.post_content} onChange={set('post_content')} />
                                            </label>
                                        </div>

                                        {/* side panels */}
                                        <div className="space-y-5">
                                            <div className={`${ui.card} space-y-3.5 border-t-4 border-t-[#c00]`}>
                                                <h2 className="text-base font-semibold">Publish</h2>
                                                <label className={ui.label}>Status
                                                    <select className={ui.input} value={form.post_status} onChange={set('post_status')}>
                                                        <option value="draft">draft</option>
                                                        <option value="publish">publish</option>
                                                    </select>
                                                </label>
                                                <label className={ui.label}>Post date
                                                    <input className={ui.input} type="datetime-local" value={form.post_date} onChange={set('post_date')} />
                                                </label>
                                                <label className={ui.label}>Category
                                                    <select className={ui.input} value={form.post_category} onChange={set('post_category')}>
                                                        <option value="">— none —</option>
                                                        {api.CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                                                    </select>
                                                </label>
                                                <label className={ui.label}>Slug (auto if empty)
                                                    <input className={ui.input} value={form.post_name} onChange={set('post_name')} />
                                                </label>
                                                <label className={ui.label}>Comments
                                                    <select className={ui.input} value={form.comment_status} onChange={set('comment_status')}>
                                                        <option value="open">open</option>
                                                        <option value="closed">closed</option>
                                                    </select>
                                                </label>
                                            </div>

                                            <div className={`${ui.card} space-y-3`}>
                                                <h2 className="text-base font-semibold">Hero image</h2>
                                                <DropZone onFiles={uploadHero} busy={uploading}>
                                                    Drag and drop a photo here, or click to choose
                                                </DropZone>
                                                {form.hero_image_link && (
                                                    <img className="max-h-40 w-full rounded-md border border-gray-200 object-cover" src={form.hero_image_link} alt="" />
                                                )}
                                                <input className={ui.input} value={form.hero_image_link} onChange={set('hero_image_link')} placeholder="…or paste an image link https://…" />
                                            </div>
                                        </div>
                                    </div>
                                </form>

                                {/* gallery (existing posts only) */}
                                {form.post_id && (
                                    <div className={ui.card}>
                                        <h2 className={ui.h2}>Gallery</h2>
                                        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
                                            {gallery.map((g) => (
                                                <div key={g.gallery_id} className="group overflow-hidden rounded-md border border-gray-200 transition hover:shadow-md">
                                                    <div className="overflow-hidden">
                                                        <img className="block h-[100px] w-full object-cover transition duration-500 group-hover:scale-110" src={g.image_link_1} alt="" />
                                                    </div>
                                                    <button type="button" className="w-full cursor-pointer border-t border-gray-200 bg-white p-1.5 text-xs font-medium text-red-700 hover:bg-red-50" onClick={() => removeImage(g.gallery_id)}>
                                                        Delete
                                                    </button>
                                                </div>
                                            ))}
                                            {gallery.length === 0 && <p className="col-span-full text-sm text-gray-500">No gallery images yet.</p>}
                                        </div>

                                        <div className="mb-3">
                                            <DropZone onFiles={uploadGallery} multiple busy={uploading}>
                                                Drag and drop photos here (you can drop several), or click to choose
                                            </DropZone>
                                        </div>

                                        <div className="flex gap-2">
                                            <input className={`${ui.input} flex-1`} value={newImg} onChange={(e) => setNewImg(e.target.value)} placeholder="Image link https://…" />
                                            <button type="button" className={ui.btn} onClick={addImage}>Add image</button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* ---------- COMMENTS ---------- */}
                        {view === 'comments' && <CommentsModeration handle={handle} onChange={loadStats} />}

                        {/* ---------- ACCOUNT ---------- */}
                        {view === 'account' && (
                            <div className="max-w-xl">
                                <ChangePassword onDone={(t) => setMsg({ type: 'ok', text: t })} handle={handle} />
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}

/* ================= Small dashboard pieces ================= */

/* number that counts up when it first gets a value */
function CountUp({ value }) {
    const [n, setN] = useState(0);
    useEffect(() => {
        if (typeof value !== 'number') return;
        let raf;
        const start = performance.now();
        const tick = (t) => {
            const p = Math.min((t - start) / 900, 1);
            setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [value]);
    return typeof value === 'number' ? n : '—';
}

function StatCard({ label, value, icon, tone, bar, onClick }) {
    const Tag = onClick ? 'button' : 'div';
    return (
        <Tag
            type={onClick ? 'button' : undefined}
            onClick={onClick}
            className={`${ui.card} group relative flex items-center gap-4 overflow-hidden border-b-4 text-left transition duration-300 hover:-translate-y-1 hover:shadow-lg ${bar} ${onClick ? 'cursor-pointer' : ''}`}
        >
            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white shadow-md transition duration-300 group-hover:scale-110 group-hover:rotate-6 ${tone}`}>
                <Icon name={icon} size={22} />
            </span>
            <span>
                <span className="block text-3xl leading-none font-bold text-gray-900"><CountUp value={value} /></span>
                <span className="mt-1 block text-xs font-medium tracking-wider text-gray-500 uppercase">{label}</span>
            </span>
        </Tag>
    );
}

/* published vs draft share */
function SplitCard({ published, drafts }) {
    const known = typeof published === 'number' && typeof drafts === 'number';
    const sum = known ? published + drafts : 0;
    const pct = known && sum > 0 ? Math.round((published / sum) * 100) : 0;
    return (
        <div className={ui.card}>
            <h2 className="mb-3 text-base font-semibold">Publishing split</h2>
            {known && sum > 0 ? (
                <>
                    <div className="flex h-3 overflow-hidden rounded-full bg-yellow-100">
                        <div className="h-full bg-green-500 transition-all duration-700" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="mt-3 flex justify-between text-xs text-gray-600">
                        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-green-500" /> Published {pct}%</span>
                        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-yellow-300" /> Drafts {100 - pct}%</span>
                    </div>
                </>
            ) : (
                <p className="py-2 text-sm text-gray-500">Not enough data yet.</p>
            )}
        </div>
    );
}

function Thumb({ src }) {
    return src ? (
        <img src={src} alt="" className="h-10 w-14 shrink-0 rounded border border-gray-200 object-cover" />
    ) : (
        <span className="grid h-10 w-14 shrink-0 place-items-center rounded border border-dashed border-gray-300 bg-gray-50 text-[10px] text-gray-400">No img</span>
    );
}

/* ================= Posts table ================= */
function PostsTable({ posts, page, totalPages, total, limit, editingId, onNew, onEdit, onDelete, onPage }) {
    const from = total === 0 ? 0 : (page - 1) * limit + 1;
    const to = Math.min(page * limit, total);
    const th = 'border-b border-gray-200 bg-gray-50 px-3 py-2.5 text-left text-xs font-semibold tracking-wider text-gray-500 uppercase';

    return (
        <div className={ui.card}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                    <h2 className="text-base font-semibold">All posts</h2>
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">{total} {total === 1 ? 'post' : 'posts'}</span>
                </div>
                <button type="button" className={`${ui.btn} inline-flex items-center gap-1.5`} onClick={onNew}>
                    <Icon name="plus" size={16} /> New post
                </button>
            </div>

            <div className="overflow-x-auto rounded-md border border-gray-200">
                <table className="w-full min-w-[720px] border-collapse text-sm">
                    <thead>
                        <tr>
                            <th className={`${th} w-14`}>ID</th>
                            <th className={th}>Post</th>
                            <th className={th}>Category</th>
                            <th className={th}>Status</th>
                            <th className={th}>Date</th>
                            <th className={`${th} text-right`}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {posts.map((p, i) => {
                            const editing = String(editingId) === String(p.post_id);
                            return (
                                <tr
                                    key={p.post_id}
                                    className={`border-b border-gray-100 transition-colors last:border-b-0 hover:bg-red-50/50 ${editing ? 'bg-red-50' : i % 2 ? 'bg-gray-50/50' : 'bg-white'}`}
                                >
                                    <td className="px-3 py-3 text-gray-500">{p.post_id}</td>
                                    <td className="max-w-[340px] px-3 py-3">
                                        <div className="flex items-center gap-3">
                                            <Thumb src={p.hero_image_link} />
                                            <div className="min-w-0">
                                                <div className="truncate font-medium text-gray-900" title={p.post_title}>{p.post_title}</div>
                                                {editing && <div className="text-xs text-[#c00]">Editing now</div>}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-3 py-3">
                                        {p.post_category
                                            ? <span className="rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">{p.post_category}</span>
                                            : <span className="text-gray-400">—</span>}
                                    </td>
                                    <td className="px-3 py-3">
                                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${pill[p.post_status] || 'bg-gray-100 text-gray-700'}`}>{p.post_status}</span>
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-3 text-gray-600">{fmtDate(p.post_date)}</td>
                                    <td className="whitespace-nowrap px-3 py-3 text-right">
                                        <button type="button" onClick={() => onEdit(p.post_id)} className="mr-1.5 cursor-pointer rounded-md border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-700 transition hover:border-[#c00] hover:text-[#c00]">Edit</button>
                                        <button type="button" onClick={() => onDelete(p)} className="cursor-pointer rounded-md border border-red-200 bg-white px-3 py-1 text-xs font-medium text-red-700 transition hover:bg-red-50">Delete</button>
                                    </td>
                                </tr>
                            );
                        })}
                        {posts.length === 0 && (
                            <tr><td colSpan="6" className="px-3 py-10 text-center text-gray-500">No posts yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            {totalPages > 0 && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-gray-500">Showing {from}–{to} of {total}</p>
                    <Pagination page={page} totalPages={totalPages} onPage={onPage} />
                </div>
            )}
        </div>
    );
}

/* ================= Pagination: 1 2 … 5 6 7 … 12 ================= */
function pageList(cur, total) {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const nums = [...new Set([1, total, cur - 1, cur, cur + 1])].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
    const out = [];
    nums.forEach((n, i) => {
        if (i && n - nums[i - 1] > 1) out.push(`gap-${n}`);
        out.push(n);
    });
    return out;
}

function Pagination({ page, totalPages, onPage }) {
    const base = 'grid h-9 min-w-9 place-items-center rounded-md border px-2.5 text-sm transition-colors';
    const idle = 'cursor-pointer border-gray-300 bg-white text-gray-700 hover:bg-gray-100';
    const off = 'cursor-default border-gray-200 bg-gray-50 text-gray-300';

    return (
        <nav aria-label="Pagination" className="flex items-center gap-1.5">
            <button type="button" className={`${base} ${page <= 1 ? off : idle}`} disabled={page <= 1} onClick={() => onPage(page - 1)}>← Prev</button>

            {pageList(page, totalPages).map((p) =>
                typeof p === 'string' ? (
                    <span key={p} className="px-1 text-gray-400">…</span>
                ) : (
                    <button
                        key={p}
                        type="button"
                        aria-current={p === page ? 'page' : undefined}
                        onClick={() => p !== page && onPage(p)}
                        className={`${base} ${p === page ? 'cursor-default border-[#c00] bg-[#c00] font-semibold text-white' : idle}`}
                    >
                        {p}
                    </button>
                )
            )}

            <button type="button" className={`${base} ${page >= totalPages ? off : idle}`} disabled={page >= totalPages} onClick={() => onPage(page + 1)}>Next →</button>
        </nav>
    );
}

/* ================= Comments moderation ================= */
function CommentsModeration({ handle, onChange }) {
    const [status, setStatus] = useState('pending');
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);

    const load = useCallback(async () => {
        setLoading(true);
        try { setItems((await api.fetchPendingComments(status)).data); }
        catch (e) { handle(e); }
        finally { setLoading(false); }
    }, [status, handle]);

    useEffect(() => { load(); }, [load]);
    useAutoRefresh(load, 15000); // new pending comments show up by themselves

    const approve = async (c) => {
        try { await api.approveComment(c.post_id, c.comment_id); load(); onChange?.(); } catch (e) { handle(e); }
    };
    const remove = async (c) => {
        if (!window.confirm('Delete this comment?')) return;
        try { await api.deleteComment(c.post_id, c.comment_id); load(); onChange?.(); } catch (e) { handle(e); }
    };

    return (
        <div className={ui.card}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold">Comments</h2>
                <div className="flex gap-1.5">
                    {['pending', 'approved', 'all'].map((s) => (
                        <button
                            key={s}
                            type="button"
                            onClick={() => setStatus(s)}
                            className={`cursor-pointer rounded-full px-3 py-1 text-sm transition ${status === s ? 'bg-[#c00] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            {loading && <p className="text-sm text-gray-500">Loading…</p>}
            {!loading && items.length === 0 && <p className="py-6 text-center text-sm text-gray-500">No {status === 'all' ? '' : status} comments.</p>}

            <ul className="space-y-3">
                {items.map((c) => (
                    <li key={`${c.post_id}-${c.comment_id}`} className="rounded-md border border-gray-200 p-3 text-sm transition hover:border-[#c00]/40 hover:shadow-sm">
                        <div className="mb-1 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                            <span className="font-semibold text-gray-800">{c.author_name}</span>
                            {c.author_email && <span>({c.author_email})</span>}
                            <span>on “{c.post_title || `post #${c.post_id}`}”</span>
                            <span>{c.created_date}</span>
                            <span className={`rounded-full px-2 py-0.5 ${c.status === 'approved' ? pill.publish : pill.draft}`}>{c.status}</span>
                        </div>
                        <p className="mb-2 whitespace-pre-line text-gray-800">{c.comment_text}</p>
                        <div>
                            {c.status === 'pending' && (
                                <button type="button" className={ui.link} onClick={() => approve(c)}>Approve</button>
                            )}
                            <button type="button" className={`${ui.link} !text-red-700`} onClick={() => remove(c)}>Delete</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

/* ================= Pop-up message (toast) ================= */
function Toast({ msg, onClose }) {
    const [shown, setShown] = useState(false);

    // slide in, then close by itself (a new message restarts the timer)
    useEffect(() => {
        if (!msg) return;
        setShown(false);
        const raf = requestAnimationFrame(() => setShown(true));
        const timer = setTimeout(onClose, msg.type === 'ok' ? 4000 : 6000);
        return () => { cancelAnimationFrame(raf); clearTimeout(timer); };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [msg]);

    if (!msg) return null;
    const ok = msg.type === 'ok';

    return createPortal(
        <div
            role="status"
            aria-live="polite"
            className={`fixed top-5 right-5 z-[400] flex w-[360px] max-w-[calc(100vw-2.5rem)] items-start gap-3 rounded-md border-l-4 bg-white p-4 shadow-2xl ring-1 ring-black/5 transition-all duration-300 ${ok ? 'border-green-600' : 'border-[#c00]'} ${shown ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'}`}
        >
            <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-sm font-bold text-white ${ok ? 'bg-green-600' : 'bg-[#c00]'}`}>
                {ok ? '✓' : '!'}
            </span>
            <p className="flex-1 text-sm leading-snug text-gray-800">{msg.text}</p>
            <button type="button" onClick={onClose} aria-label="Close" className="cursor-pointer text-xl leading-none text-gray-400 hover:text-gray-700">×</button>
        </div>,
        document.body
    );
}

/* ================= Drag and drop zone ================= */
function DropZone({ onFiles, multiple = false, busy, children }) {
    const [over, setOver] = useState(false);
    const pick = (list) => {
        const files = [...list].filter((f) => f.type.startsWith('image/'));
        if (files.length) onFiles(multiple ? files : files.slice(0, 1));
    };
    return (
        <label
            onDragOver={(e) => { e.preventDefault(); setOver(true); }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => { e.preventDefault(); setOver(false); pick(e.dataTransfer.files); }}
            className={`flex cursor-pointer items-center justify-center rounded-md border-2 border-dashed px-4 py-6 text-center text-sm transition-colors ${over ? 'border-[#c00] bg-red-50 text-[#c00]' : 'border-gray-300 bg-gray-50 text-gray-500 hover:border-[#c00] hover:text-[#c00]'}`}
        >
            <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                multiple={multiple}
                className="hidden"
                onChange={(e) => { pick(e.target.files); e.target.value = ''; }}
            />
            {busy ? 'Uploading…' : children}
        </label>
    );
}

/* ================= Change password ================= */
function ChangePassword({ onDone, handle }) {
    const [cur, setCur] = useState('');
    const [next, setNext] = useState('');
    const [again, setAgain] = useState('');
    const [error, setError] = useState('');

    const submit = async (e) => {
        e.preventDefault();
        setError('');
        if (next.length < 8) return setError('New password must be at least 8 characters.');
        if (next !== again) return setError('New passwords do not match.');
        try {
            await api.changePassword(cur, next);
            setCur(''); setNext(''); setAgain('');
            onDone('Password changed. Other devices were signed out.');
        } catch (err) {
            if (err.status === 401) handle(err); else setError(err.message);
        }
    };

    return (
        <form className={ui.card} onSubmit={submit}>
            <h2 className={ui.h2}>Change password</h2>
            {error && <div className={ui.err}>{error}</div>}
            <div className={ui.grid}>
                <label className={`${ui.label} sm:col-span-2`}>Current password
                    <input className={ui.input} type="password" value={cur} onChange={(e) => setCur(e.target.value)} autoComplete="current-password" />
                </label>
                <label className={ui.label}>New password
                    <input className={ui.input} type="password" value={next} onChange={(e) => setNext(e.target.value)} autoComplete="new-password" />
                </label>
                <label className={ui.label}>Repeat new password
                    <input className={ui.input} type="password" value={again} onChange={(e) => setAgain(e.target.value)} autoComplete="new-password" />
                </label>
            </div>
            <div className="mt-4"><button className={ui.btn}>Update password</button></div>
        </form>
    );
}