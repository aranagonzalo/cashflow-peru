'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

import Icon from '@/components/ui/AppIcon';

import ConsolidationControls from './ConsolidationControls';
import FinancialFreedomIndicator from './FinancialFreedomIndicator';
import TimeNavigationControls from './TimeNavigationControls';

interface NavItem {
  label: string;
  path: string;
  iconName: string;
  shortLabel: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Dashboard',
    shortLabel: 'Dashboard',
    path: '/financial-dashboard',
    iconName: 'HomeIcon',
  },
  {
    label: 'Transacciones',
    shortLabel: 'Trans.',
    path: '/transaction-management',
    iconName: 'ArrowsRightLeftIcon',
  },
  {
    label: 'Activos y Pasivos',
    shortLabel: 'Act./Pas.',
    path: '/asset-liability-manager',
    iconName: 'ScaleIcon',
  },
];

interface PrimaryTabNavigationProps {
  financialFreedomPercentage?: number;
  isConsolidated?: boolean;
  onConsolidate?: (month: Date) => Promise<void>;
}

const PrimaryTabNavigation = ({
  financialFreedomPercentage = 42.5,
  isConsolidated = false,
  onConsolidate,
}: PrimaryTabNavigationProps) => {
  const pathname = usePathname();
  const [currentMonth, setCurrentMonth] = useState<Date>(
    () => new Date(new Date().getFullYear(), new Date().getMonth(), 1)
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const now = new Date();
  const isCurrentMonth =
    currentMonth.getMonth() === now.getMonth() && currentMonth.getFullYear() === now.getFullYear();

  const handleConsolidate = useCallback(
    async (month: Date) => {
      if (onConsolidate) await onConsolidate(month);
    },
    [onConsolidate]
  );

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close mobile menu on ESC
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-[100] bg-card border-b border-border shadow-elevation-1"
      role="banner"
    >
      <div className="flex items-center h-16 px-4 lg:px-6 gap-4">
        {/* Logo */}
        <Link
          href="/financial-dashboard"
          className="flex items-center gap-2 flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          aria-label="Ir al Dashboard principal"
        >
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center flex-shrink-0">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M9 2L3 6v8h4v-4h4v4h4V6L9 2z" fill="white" />
              <circle cx="9" cy="8" r="1.5" fill="white" opacity="0.7" />
            </svg>
          </div>
          <span className="font-heading font-semibold text-base text-text-primary hidden sm:block leading-none">
            CashFlow<span className="text-primary">PE</span>
          </span>
        </Link>

        {/* Desktop Tab Navigation */}
        <nav className="hidden md:flex items-center gap-1 flex-1" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.path || pathname?.startsWith(item.path + '/');
            return (
              <Link
                key={item.path}
                href={item.path}
                aria-current={isActive ? 'page' : undefined}
                className={[
                  'flex items-center gap-2 h-11 px-4 rounded-md font-caption font-medium text-sm',
                  'transition-all duration-[250ms] ease-standard whitespace-nowrap',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                  'hover:-translate-y-px active:scale-[0.97]',
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-elevation-1'
                    : 'text-text-secondary hover:text-text-primary hover:bg-muted',
                ].join(' ')}
              >
                <Icon
                  name={item.iconName as any}
                  size={16}
                  variant={isActive ? 'solid' : 'outline'}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Spacer for mobile */}
        <div className="flex-1 md:hidden" />

        {/* Right side controls */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Financial Freedom Indicator - hidden on small screens */}
          <div className="hidden lg:flex">
            <FinancialFreedomIndicator percentage={financialFreedomPercentage} compact={false} />
          </div>
          <div className="hidden md:hidden lg:hidden xl:flex">
            <FinancialFreedomIndicator percentage={financialFreedomPercentage} compact={true} />
          </div>

          {/* Time Navigation */}
          <div className="hidden sm:flex">
            <TimeNavigationControls
              currentMonth={currentMonth}
              onMonthChange={setCurrentMonth}
              compact={false}
            />
          </div>

          {/* Consolidation Controls */}
          <ConsolidationControls
            currentMonth={currentMonth}
            isCurrentMonth={isCurrentMonth}
            isConsolidated={isConsolidated}
            onConsolidate={handleConsolidate}
          />

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            className={[
              'md:hidden flex items-center justify-center w-11 h-11 rounded-md border border-border',
              'bg-card text-foreground transition-all duration-[250ms]',
              'hover:bg-muted active:scale-[0.97]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
            ].join(' ')}
          >
            <Icon name={mobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'} size={20} variant="outline" />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden bg-card border-t border-border shadow-elevation-3"
          role="navigation"
          aria-label="Menú de navegación móvil"
        >
          {/* Mobile time navigation */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border sm:hidden">
            <span className="font-caption text-xs text-text-secondary font-medium uppercase tracking-wide">
              Período
            </span>
            <TimeNavigationControls
              currentMonth={currentMonth}
              onMonthChange={setCurrentMonth}
              compact={true}
            />
          </div>

          {/* Mobile freedom indicator */}
          <div className="px-4 py-3 border-b border-border">
            <FinancialFreedomIndicator percentage={financialFreedomPercentage} compact={false} />
          </div>

          {/* Mobile nav items */}
          <nav className="py-2">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.path || pathname?.startsWith(item.path + '/');
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={[
                    'flex items-center gap-3 px-4 py-3 font-caption font-medium text-sm',
                    'transition-all duration-[250ms] ease-standard',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                    'active:scale-[0.98]',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-text-secondary hover:text-text-primary hover:bg-muted',
                  ].join(' ')}
                >
                  <Icon
                    name={item.iconName as any}
                    size={18}
                    variant={isActive ? 'solid' : 'outline'}
                  />
                  <span>{item.label}</span>
                  {isActive && (
                    <Icon
                      name="ChevronRightIcon"
                      size={14}
                      variant="outline"
                      className="ml-auto opacity-70"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile consolidation */}
          {isCurrentMonth && !isConsolidated && (
            <div className="px-4 py-3 border-t border-border">
              <ConsolidationControls
                currentMonth={currentMonth}
                isCurrentMonth={isCurrentMonth}
                isConsolidated={isConsolidated}
                onConsolidate={handleConsolidate}
              />
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default PrimaryTabNavigation;
