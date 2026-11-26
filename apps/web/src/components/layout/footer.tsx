import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

interface SocialLink {
  name: string;
  href: string;
  icon: (props: SVGProps<SVGSVGElement>) => React.JSX.Element;
}

const socialLinks: readonly SocialLink[] = [
  {
    name: 'GitHub',
    href: 'https://github.com/md-saju-ahmed/datascope',
    icon: (props: SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (props: SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.53 1.53 0 0 0-1.53-1.53 1.53 1.53 0 0 0-1.53 1.53 1.53 1.53 0 0 0 1.53 1.53 1.53 1.53 0 0 0 1.53-1.53m-1.39 9.74h2.79v-8.37H5.07v8.37z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    icon: (props: SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export function Footer({
  variant = 'default',
  className,
  containerClassName,
}: {
  variant?: 'default' | 'landing';
  className?: string;
  containerClassName?: string;
}) {
  const isLanding = variant === 'landing';

  return (
    <footer
      className={cn(
        isLanding
          ? 'border-t border-slate-800 bg-[#0b1c30] py-8 text-slate-400'
          : 'border-t border-border bg-surface text-xs text-muted-foreground',
        className,
      )}
    >
      <div
        className={cn(
          isLanding
            ? 'mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-6 sm:flex-row'
            : 'mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8',
          containerClassName,
        )}
      >
        {/* Left side: Copyright notice */}
        <div
          className={cn(
            'text-center sm:text-left',
            isLanding && 'text-sm font-normal text-slate-300',
          )}
        >
          <span>
            &copy; {new Date().getFullYear()} DataScope. All rights reserved.
          </span>
        </div>

        {/* Right side: Social links */}
        <div
          className={cn(
            'flex items-center',
            isLanding ? 'gap-6 text-slate-300' : 'gap-2',
          )}
        >
          {socialLinks.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              title={name}
              className={cn(
                isLanding
                  ? 'transition-colors hover:text-[#2dd4bf]'
                  : 'flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
              )}
            >
              <Icon
                className={isLanding ? 'h-5 w-5' : 'h-4 w-4'}
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
