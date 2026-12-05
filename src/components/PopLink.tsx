import {type MouseEvent, type ReactNode, useEffect, useRef, useState} from 'react';
import {Link, type LinkProps, useNavigate} from 'react-router-dom';

interface PopLinkProps extends Omit<LinkProps, 'to'> {
  to: string;
  children: ReactNode;
  className?: string;
}

export function PopLink({to, children, className = '', onClick, ...rest}: PopLinkProps) {
  const navigate = useNavigate();
  const [isPopping, setIsPopping] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    const isTouchOrMobile =
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768);

    if (isTouchOrMobile) {
      e.preventDefault();
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      setIsPopping(true);
      timerRef.current = window.setTimeout(() => {
        setIsPopping(false);
        navigate(to);
      }, 150);
    }
  };

  return (
    <Link
      to={to}
      onClick={handleClick}
      className={`btn-pop ${isPopping ? 'is-popping' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}
