import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { buttonClass, type ButtonSize, type ButtonVariant } from './styles';

type Variant = ButtonVariant;
type Size = ButtonSize;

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

// Merged with `cn` so a caller's className can override the size (e.g. h-11 px-3 in the header).
const classesFor = (variant?: Variant, size?: Size, className?: string) => cn(buttonClass(variant, size), className);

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
