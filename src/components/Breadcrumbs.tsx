import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface VisibleBreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: VisibleBreadcrumbItem[];
  isDark?: boolean;
  className?: string;
}

export default function Breadcrumbs({
  items,
  isDark = false,
  className = '',
}: BreadcrumbsProps) {
  if (!items || items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs ${
          isDark ? 'text-[#C5B9AE]' : 'text-[#574D46]'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5 min-w-0">
              {idx > 0 && (
                <ChevronRight
                  className="w-3.5 h-3.5 opacity-55 shrink-0"
                  aria-hidden="true"
                />
              )}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={`font-semibold truncate max-w-[260px] sm:max-w-md ${
                    isDark ? 'text-[#FDF8F1]' : 'text-[#1E120D]'
                  }`}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="font-medium hover:text-[#B87A28] transition-colors truncate max-w-[220px] sm:max-w-xs"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
