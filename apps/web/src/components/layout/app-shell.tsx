'use client';
import { useSignOut } from '@/features/auth/logout-button';
import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Database,
  LayoutDashboard,
  Search,
  Bookmark,
  History,
  ChartNoAxesCombined,
  Settings,
  Users,
  Shield,
  SlidersHorizontal,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
  Moon,
  Monitor,
  LogOut,
} from 'lucide-react';
import { useAppSelector } from '@/store/hooks';
import { datasetSlice } from '@/store/slices/dataset-slice';
import { authSlice } from '@/store/slices/auth-slice';
import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { PreferencesBridge } from '@/features/settings/preferences';
import {
  getStoredThemeMode,
  setThemeMode,
  type ThemeMode,
} from './theme-toggle';
import { Footer } from './footer';

const SIDEBAR_STORAGE_KEY = 'datascope-sidebar-collapsed';

const navigation = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/datasets', label: 'Dataset Library', icon: Database },
  { href: '/search', label: 'Data Explorer', icon: Search },
  { href: '/saved-views', label: 'Saved Views', icon: Bookmark },
  { href: '/history', label: 'Search History', icon: History },
  { href: '/analytics', label: 'Analytics', icon: ChartNoAxesCombined },
  { href: '/settings', label: 'Settings', icon: Settings },
];
const administration = [
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/datasets', label: 'Datasets', icon: Database },
  { href: '/admin/permissions', label: 'Permissions', icon: Shield },
  { href: '/admin/system', label: 'System', icon: SlidersHorizontal },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [themeMode, setLocalThemeMode] = useState<ThemeMode>('system');
  const { signOut, pending: signingOut, error: signOutError } = useSignOut();
  const user = useAppSelector(authSlice.selectors.selectUser);
  const selectedDataset = useAppSelector(
    datasetSlice.selectors.selectActiveDatasetId,
  );
  const defaultDataset = useAppSelector(
    (s) => s.uiPreferences.defaultDatasetId,
  );
  const routeDataset = /^\/datasets\/([a-f0-9-]{36})\//i.exec(pathname)?.[1];
  const activeDataset = routeDataset ?? selectedDataset ?? defaultDataset;

  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true');
    } catch {
      // Ignore storage access errors
    }
    const syncTheme = () => {
      setLocalThemeMode(getStoredThemeMode());
    };
    syncTheme();
    window.addEventListener('datascope-theme-change', syncTheme);
    window.addEventListener('storage', syncTheme);
    return () => {
      window.removeEventListener('datascope-theme-change', syncTheme);
      window.removeEventListener('storage', syncTheme);
    };
  }, []);

  function toggleSidebar() {
    const next = !collapsed;
    setCollapsed(next);
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
    } catch {
      // Ignore storage access errors
    }
  }

  function handleThemeChange(mode: ThemeMode) {
    setLocalThemeMode(mode);
    setThemeMode(mode);
  }

  if (!user)
    return (
      <main className="mx-auto max-w-xl p-8">
        <h1 className="text-2xl font-semibold">Sign in required</h1>
        <Link
          href="/login"
          className="mt-4 inline-flex min-h-10 items-center text-primary underline"
        >
          Go to sign in
        </Link>
      </main>
    );

  const currentUser = user;
  const avatarInitial = currentUser.email.charAt(0).toUpperCase() || 'U';
  const items = navigation.filter(
    (item) => item.href !== '/analytics' || currentUser.role !== 'viewer',
  );

  const activeSectionTitle =
    [...navigation, ...administration].find(
      (item) =>
        pathname === item.href ||
        (item.href === '/search' &&
          !!routeDataset &&
          pathname.endsWith('/explore')),
    )?.label ?? 'Workspace';

  function renderNavLink(
    item: (typeof navigation)[number],
    isCollapsed: boolean,
    onNavigate?: () => void,
  ) {
    const { href, label, icon: Icon } = item;
    const resolvedHref =
      href === '/search'
        ? activeDataset
          ? `/datasets/${activeDataset}/explore`
          : '/search'
        : href;
    const isActive =
      pathname === href ||
      (href === '/search' && !!routeDataset && pathname.endsWith('/explore'));

    const linkElement = (
      <Link
        key={href}
        href={resolvedHref}
        aria-label={isCollapsed ? label : undefined}
        {...(onNavigate ? { onClick: onNavigate } : {})}
        aria-current={isActive ? 'page' : undefined}
        className={cn(
          'flex min-h-11 items-center rounded-xl text-sm transition-colors',
          isCollapsed ? 'justify-center px-0' : 'gap-3 px-3',
          isActive
            ? 'border border-[#0f766e]/20 bg-[#f0fdfa] font-semibold text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-300'
            : 'border border-transparent text-slate-600 hover:bg-muted hover:text-foreground dark:text-slate-300',
        )}
      >
        <Icon size={18} className="shrink-0" aria-hidden="true" />
        {!isCollapsed && <span className="truncate">{label}</span>}
      </Link>
    );

    if (!isCollapsed) return linkElement;

    return (
      <Tooltip key={href}>
        <TooltipTrigger asChild>{linkElement}</TooltipTrigger>
        <TooltipContent side="right">{label}</TooltipContent>
      </Tooltip>
    );
  }

  function renderNav(isCollapsed: boolean, onNavigate?: () => void) {
    const advancedLink = (
      <Link
        href="/search?mode=advanced"
        aria-label={isCollapsed ? 'Advanced Search' : undefined}
        {...(onNavigate ? { onClick: onNavigate } : {})}
        className={cn(
          'flex min-h-11 items-center rounded-xl border border-transparent text-sm text-slate-600 transition-colors hover:bg-muted hover:text-foreground dark:text-slate-300',
          isCollapsed ? 'justify-center px-0' : 'gap-3 px-3',
        )}
      >
        <SlidersHorizontal size={18} className="shrink-0" aria-hidden="true" />
        {!isCollapsed && <span className="truncate">Advanced Search</span>}
      </Link>
    );

    return (
      <nav aria-label="Main navigation" className="space-y-1">
        {items.map((item) => renderNavLink(item, isCollapsed, onNavigate))}
        {currentUser.role !== 'viewer' &&
          (isCollapsed ? (
            <Tooltip>
              <TooltipTrigger asChild>{advancedLink}</TooltipTrigger>
              <TooltipContent side="right">Advanced Search</TooltipContent>
            </Tooltip>
          ) : (
            advancedLink
          ))}
        {currentUser.role === 'admin' && (
          <>
            {isCollapsed ? (
              <div className="my-3 border-t border-border" role="separator" />
            ) : (
              <p className="px-3 pt-6 pb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Administration
              </p>
            )}
            {administration.map((item) =>
              renderNavLink(item, isCollapsed, onNavigate),
            )}
          </>
        )}
      </nav>
    );
  }

  return (
    <TooltipProvider delayDuration={150}>
      <div
        className={cn(
          'min-h-dvh lg:grid lg:transition-[grid-template-columns] lg:duration-200',
          collapsed
            ? 'lg:grid-cols-[72px_minmax(0,1fr)]'
            : 'lg:grid-cols-[248px_minmax(0,1fr)]',
        )}
      >
        <PreferencesBridge />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-surface focus:p-3 focus:shadow-md"
        >
          Skip to content
        </a>

        <aside
          data-collapsed={collapsed}
          className={cn(
            'sticky top-0 hidden h-dvh flex-col overflow-y-auto scrollbar-sleek border-r border-slate-200/80 bg-surface dark:border-border lg:flex',
            collapsed ? 'px-2.5 py-4' : 'p-4',
          )}
        >
          <div
            className={cn(
              'mb-6 flex items-center',
              collapsed ? 'flex-col gap-3' : 'justify-between gap-2 px-1',
            )}
          >
            <Link
              href="/dashboard"
              aria-label="DataScope"
              className={cn(
                'flex min-h-10 items-center gap-2.5 text-lg font-semibold tracking-tight text-[#0b1c30] transition-opacity hover:opacity-90 dark:text-foreground',
                collapsed && 'justify-center',
              )}
            >
              <img
                src="/logo.svg"
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 shrink-0"
                aria-hidden="true"
              />
              {!collapsed && <span>DataScope</span>}
            </Link>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={toggleSidebar}
                  aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                  aria-expanded={!collapsed}
                  className="min-h-9 w-9 shrink-0 p-0 text-muted-foreground hover:text-foreground"
                >
                  {collapsed ? (
                    <PanelLeftOpen size={17} aria-hidden="true" />
                  ) : (
                    <PanelLeftClose size={17} aria-hidden="true" />
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                {collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              </TooltipContent>
            </Tooltip>
          </div>

          {renderNav(collapsed)}

          {!collapsed && (
            <div className="mt-auto border-t border-border/70 px-3 pt-4 text-xs leading-5 text-muted-foreground">
              <p className="font-medium text-foreground/80">
                Enterprise Discovery
              </p>
              <p>Permission-aware workspace</p>
            </div>
          )}
        </aside>

        <div className="flex min-h-dvh min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-3 py-2.5 backdrop-blur sm:gap-4 sm:px-6 dark:border-border dark:bg-surface/95">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="lg:hidden">
                <Sheet
                  open={open}
                  onOpenChange={setOpen}
                  trigger={
                    <Button
                      variant="outline"
                      aria-label="Open navigation"
                      className="min-h-9 min-w-9 p-0"
                    >
                      <Menu size={18} />
                    </Button>
                  }
                >
                  <div className="mb-6 flex items-center gap-2.5 px-3">
                    <img
                      src="/logo.svg"
                      alt=""
                      width={24}
                      height={24}
                      className="h-6 w-6"
                      aria-hidden="true"
                    />
                    <span className="text-lg font-semibold text-[#0b1c30] dark:text-foreground">
                      DataScope
                    </span>
                  </div>
                  {renderNav(false, () => {
                    setOpen(false);
                  })}
                </Sheet>
              </div>

              <Link
                href="/dashboard"
                className="flex items-center gap-2 text-sm font-semibold text-[#0b1c30] dark:text-foreground lg:hidden"
              >
                <img
                  src="/logo.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="h-5.5 w-5.5 shrink-0"
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">DataScope</span>
              </Link>

              <div className="hidden items-center gap-2 lg:flex">
                <span className="text-sm font-semibold text-[#0b1c30] dark:text-foreground">
                  {activeSectionTitle}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    aria-label="Theme menu"
                    className="min-h-9 w-9 px-0 text-muted-foreground hover:text-foreground"
                  >
                    {themeMode === 'dark' ? (
                      <Moon size={16} aria-hidden="true" />
                    ) : themeMode === 'light' ? (
                      <Sun size={16} aria-hidden="true" />
                    ) : (
                      <Monitor size={16} aria-hidden="true" />
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40">
                  <DropdownMenuRadioGroup
                    value={themeMode}
                    onValueChange={(value) => {
                      if (
                        value === 'light' ||
                        value === 'dark' ||
                        value === 'system'
                      ) {
                        handleThemeChange(value);
                      }
                    }}
                  >
                    <DropdownMenuRadioItem value="light">
                      <Sun
                        size={14}
                        className="text-muted-foreground"
                        aria-hidden="true"
                      />
                      <span>Light</span>
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="dark">
                      <Moon
                        size={14}
                        className="text-muted-foreground"
                        aria-hidden="true"
                      />
                      <span>Dark</span>
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="system">
                      <Monitor
                        size={14}
                        className="text-muted-foreground"
                        aria-hidden="true"
                      />
                      <span>System</span>
                    </DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label="Account menu"
                    title={`${currentUser.email} (${currentUser.role})`}
                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#0f766e]/25 bg-[#f0fdfa] text-sm font-semibold text-[#0f766e] shadow-2xs transition-colors hover:bg-[#ccfbf1]/60 focus-visible:outline-2 focus-visible:outline-ring dark:border-teal-500/35 dark:bg-teal-950/70 dark:text-teal-300 dark:hover:bg-teal-900/70"
                  >
                    {avatarInitial}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64">
                  <div className="px-2.5 py-2">
                    <p className="text-xs font-medium text-muted-foreground">
                      Signed in as
                    </p>
                    <p
                      className="mt-0.5 truncate text-sm font-semibold text-[#0b1c30] dark:text-foreground"
                      title={currentUser.email}
                    >
                      {currentUser.email}
                    </p>
                    <span className="mt-1.5 inline-flex items-center rounded-full border border-[#0f766e]/20 bg-[#f0fdfa] px-2 py-0.5 text-[11px] font-semibold capitalize text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-300">
                      {currentUser.role}
                    </span>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/settings">
                      <Settings
                        size={15}
                        className="text-muted-foreground"
                        aria-hidden="true"
                      />
                      <span>Settings</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    disabled={signingOut}
                    onSelect={() => {
                      void signOut();
                    }}
                    className="text-destructive focus:text-destructive"
                  >
                    <LogOut size={15} aria-hidden="true" />
                    <span>{signingOut ? 'Signing out…' : 'Sign out'}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {signOutError && (
            <div className="border-b border-destructive/20 bg-destructive/10 px-4 py-2 text-sm text-destructive sm:px-6">
              <p role="alert">Sign out failed. {signOutError}</p>
            </div>
          )}

          <main
            id="main-content"
            tabIndex={-1}
            className="min-w-0 flex-1 p-4 outline-none sm:p-6 lg:p-8"
          >
            {children}
          </main>
          <Footer
            containerClassName="max-w-full px-0 sm:px-0 lg:px-0"
            className="mt-auto border-t border-border px-4 py-4 sm:px-6"
          />
        </div>
      </div>
    </TooltipProvider>
  );
}
