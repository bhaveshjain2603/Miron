import { type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import {
  Activity, Bell, Boxes, ClipboardList, Factory, FileBarChart, FileText, Gauge, Layers3, Menu, Moon, PackageCheck, PanelLeftClose, PanelLeftOpen, Plus, Search, Settings, Sun, Truck, Users, X,
} from 'lucide-react';

const nav = [
  { href: '/', label: 'Overview', icon: Gauge },
  { href: '/orders', label: 'Orders', icon: ClipboardList },
  { href: '/customers', label: 'Customers', icon: Users },
  { href: '/products', label: 'Products', icon: Boxes },
  { href: '/materials', label: 'Materials', icon: Layers3 },
  { href: '/production', label: 'Production', icon: Factory },
  { href: '/dispatch', label: 'Dispatch', icon: Truck },
  { href: '/invoices', label: 'Invoices', icon: FileText },
  { href: '/reports', label: 'Reports', icon: FileBarChart },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function Button({ children, onClick, variant = 'primary', className = '', type = 'button', disabled = false, ...props }: { children: ReactNode; onClick?: () => void; variant?: 'primary'|'secondary'|'ghost'|'danger'; className?: string; type?: 'button'|'submit'; disabled?: boolean; [key: string]: unknown }) {
  const colors = { primary: 'bg-primary text-primary-foreground hover:brightness-105', secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/75', ghost: 'hover:bg-muted text-muted-foreground hover:text-foreground', danger: 'bg-destructive text-destructive-foreground hover:brightness-105' };
  return <button type={type} onClick={onClick} disabled={disabled} className={`inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${colors[variant]} ${className}`} {...props}>{children}</button>;
}

export function Input({ className = '', ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`h-10 w-full rounded-lg border border-input bg-card px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 ${className}`} {...props} />;
}

export function Select({ className = '', ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={`h-10 rounded-lg border border-input bg-card px-3 text-sm outline-none focus:border-primary ${className}`} {...props} />;
}

export function Card({ children, className = '', ...props }: { children: ReactNode; className?: string; [key: string]: unknown }) {
  return <section className={`rounded-xl border border-card-border bg-card shadow-[0_10px_30px_hsl(224_27%_18%/0.04)] ${className}`} {...props}>{children}</section>;
}

export function Badge({ children, tone = 'neutral', className = '' }: { children: ReactNode; tone?: string; className?: string }) {
  const tones: Record<string, string> = { good: 'bg-accent/12 text-accent', warning: 'bg-amber-500/12 text-amber-700 dark:text-amber-300', danger: 'bg-destructive/12 text-destructive', info: 'bg-primary/12 text-primary', neutral: 'bg-muted text-muted-foreground' };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[.08em] ${tones[tone] || tones.neutral} ${className}`}>{children}</span>;
}

export function Skeleton({ className = '' }: { className?: string }) { return <div className={`animate-pulse rounded-lg bg-muted ${className}`} />; }

export function EmptyState({ title, detail, action }: { title: string; detail: string; action?: ReactNode }) {
  return <div className="flex min-h-52 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/20 p-8 text-center"><div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary"><Activity size={19} /></div><h3 className="font-serif text-xl font-semibold">{title}</h3><p className="mt-1 max-w-sm text-sm text-muted-foreground">{detail}</p>{action && <div className="mt-5">{action}</div>}</div>;
}

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-8 text-center"><p className="font-semibold text-destructive">We couldn't load this view.</p><p className="mt-1 text-sm text-muted-foreground">The operations service may be catching up.</p><Button onClick={onRetry} variant="secondary" className="mt-4">Try again</Button></div>;
}

export function AppShell({ children, title, eyebrow, action }: { children: ReactNode; title: string; eyebrow: string; action?: ReactNode }) {
  const [location] = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('miron-theme') === 'dark');
  const [noticeOpen, setNoticeOpen] = useState(false);
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); localStorage.setItem('miron-theme', dark ? 'dark' : 'light'); }, [dark]);
  return <div className="miron-shell min-h-[100dvh] bg-background">
    <aside className={`no-print fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col bg-sidebar text-sidebar-foreground transition-transform duration-300 md:translate-x-0 ${collapsed ? 'md:w-[78px]' : ''} ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex h-[82px] items-center justify-between border-b border-sidebar-border px-5"><Link href="/" data-testid="link-brand" className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary font-serif text-xl font-bold text-sidebar-primary-foreground">M</span>{!collapsed && <span className="font-mono text-[15px] font-bold tracking-[.28em]">MIRON</span>}</Link><button data-testid="button-close-sidebar" className="rounded p-1 text-sidebar-foreground/60 hover:bg-sidebar-accent md:hidden" onClick={() => setMobileOpen(false)}><X size={18} /></button></div>
      <div className="flex-1 overflow-y-auto px-3 py-5"><p className={`mb-3 px-3 text-[10px] font-bold uppercase tracking-[.2em] text-sidebar-foreground/40 ${collapsed ? 'text-center' : ''}`}>{collapsed ? '•' : 'Operations'}</p>{nav.map(({ href, label, icon: Icon }) => { const active = location === href; return <Link key={href} href={href} data-testid={`link-nav-${label.toLowerCase()}`} title={collapsed ? label : undefined} className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${active ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-md shadow-sidebar-primary/15' : 'text-sidebar-foreground/65 hover:bg-sidebar-accent hover:text-sidebar-foreground'} ${collapsed ? 'justify-center' : ''}`}><Icon size={17} strokeWidth={active ? 2.2 : 1.8} />{!collapsed && <span>{label}</span>}</Link>; })}</div>
      <div className={`border-t border-sidebar-border p-4 ${collapsed ? 'text-center' : ''}`}><div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}><div className="flex h-8 w-8 items-center justify-center rounded-full bg-sidebar-primary/15 font-mono text-xs text-sidebar-primary">OL</div>{!collapsed && <div><p className="text-xs font-semibold">Operations Lead</p><p className="text-[11px] text-sidebar-foreground/45">Admin workspace</p></div>}</div></div>
      <button data-testid="button-collapse-sidebar" onClick={() => setCollapsed(!collapsed)} className="absolute -right-3 top-[74px] hidden h-6 w-6 items-center justify-center rounded-full border border-sidebar-border bg-sidebar text-sidebar-foreground md:flex">{collapsed ? <PanelLeftOpen size={12} /> : <PanelLeftClose size={12} />}</button>
    </aside>
    {mobileOpen && <button aria-label="Close menu" data-testid="button-overlay-menu" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-30 bg-foreground/20 md:hidden" />}
    <main className={`min-h-[100dvh] transition-[padding] duration-300 md:pl-[248px] ${collapsed ? 'md:pl-[78px]' : ''}`}>
      <header className="no-print sticky top-0 z-20 flex h-[82px] items-center justify-between border-b border-border/70 bg-background/85 px-5 backdrop-blur-xl md:px-9"><div className="flex items-center gap-3"><button data-testid="button-open-sidebar" onClick={() => setMobileOpen(true)} className="rounded-lg p-2 hover:bg-muted md:hidden"><Menu size={20} /></button><div><p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-primary">{eyebrow}</p><h1 className="font-serif text-[26px] font-semibold leading-none tracking-tight">{title}</h1></div></div><div className="flex items-center gap-2"><div className="relative"><button data-testid="button-notifications" onClick={() => setNoticeOpen(!noticeOpen)} className="relative rounded-lg p-2.5 text-muted-foreground hover:bg-muted"><Bell size={18} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-primary" /></button>{noticeOpen && <div className="animate-fade absolute right-0 top-12 z-30 w-64 rounded-xl border border-border bg-card p-4 shadow-xl"><p className="font-semibold">Plant pulse is clear</p><p className="mt-1 text-xs text-muted-foreground">No new operational notices require your attention.</p><Button onClick={() => setNoticeOpen(false)} variant="ghost" className="mt-3 h-8 w-full text-xs">Dismiss</Button></div>}</div><button data-testid="button-theme-toggle" onClick={() => setDark(!dark)} className="rounded-lg p-2.5 text-muted-foreground hover:bg-muted">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>{action}</div></header>
      <div className="mx-auto max-w-[1600px] p-5 md:p-9">{children}</div>
    </main>
  </div>;
}

export function PageIntro({ title, detail, action }: { title: string; detail: string; action?: ReactNode }) {
  return <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-primary">MIRON / control surface</p><h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2><p className="mt-2 text-sm text-muted-foreground">{detail}</p></div>{action}</div>;
}

export function SearchBox({ value, onChange, placeholder = 'Search records' }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return <div className="relative min-w-0 flex-1"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" /><Input data-testid="input-search" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="pl-9" /></div>;
}

export function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  return <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/35 p-0 backdrop-blur-sm sm:items-center sm:p-4"><div className="animate-rise max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-t-2xl border border-border bg-card p-6 shadow-2xl sm:rounded-2xl"><div className="mb-5 flex items-center justify-between"><h3 className="font-serif text-2xl font-semibold">{title}</h3><button data-testid="button-close-modal" onClick={onClose} className="rounded-lg p-2 text-muted-foreground hover:bg-muted"><X size={18} /></button></div>{children}</div></div>;
}

export function FormField({ label, children }: { label: string; children: ReactNode }) { return <label className="space-y-1.5 text-sm"><span className="font-semibold text-foreground/80">{label}</span>{children}</label>; }