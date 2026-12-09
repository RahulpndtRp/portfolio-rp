import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { colorTransition, focusRing } from './styles';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'lg';

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps | 'href' | 'download'> & {
    href: string;
    download?: string;
  };

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
    download?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium disabled:pointer-events-none disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-accent-ink hover:bg-accent-strong',
  secondary: 'border border-line-strong text-fg hover:border-accent',
  ghost: 'text-muted hover:text-fg',
};

const sizes: Record<Size, string> = {
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
};

const classesFor = (variant: Variant = 'primary', size: Size = 'md', className?: string) =>
  cn(base, variants[variant], sizes[size], colorTransition, focusRing, className);

/** Renders an `<a>` when `href` is given, otherwise a `<button type="button">`. */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant, size, className, children, ...rest } = props;
    return (
      <a {...rest} className={classesFor(variant, size, className)}>
        {children}
      </a>
    );
  }

  const { variant, size, className, children, type = 'button', ...rest } = props;
  return (
    <button {...rest} type={type} className={classesFor(variant, size, className)}>
      {children}
    </button>
  );
}
