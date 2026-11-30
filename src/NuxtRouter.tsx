import React, { createContext, useContext, useState, useEffect } from 'react';

export type NuxtPath = '/' | '/taller';

interface NuxtRouterContextType {
  path: NuxtPath;
  navigateTo: (to: NuxtPath | string) => void;
  fullPath: string;
}

const NuxtRouterContext = createContext<NuxtRouterContextType>({
  path: '/',
  navigateTo: () => {},
  fullPath: '/',
});

export const NuxtRouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const getInitialPath = (): NuxtPath => {
    if (typeof window === 'undefined') return '/';
    const currentPath = window.location.pathname;
    if (currentPath === '/taller') {
      return currentPath as NuxtPath;
    }
    // Also check hash for iframe safety if needed
    const hash = window.location.hash.replace('#', '');
    if (hash === '/taller') {
      return hash as NuxtPath;
    }
    return '/';
  };

  const [path, setPath] = useState<NuxtPath>(getInitialPath);

  useEffect(() => {
    const handlePopState = () => {
      setPath(getInitialPath());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (to: NuxtPath | string) => {
    let cleanPath: NuxtPath = '/';
    if (to === '/taller') {
      cleanPath = to;
    }
    setPath(cleanPath);
    try {
      window.history.pushState({}, '', cleanPath);
    } catch {
      // Fallback for strict iframes
      window.location.hash = cleanPath;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <NuxtRouterContext.Provider value={{ path, navigateTo, fullPath: path }}>
      {children}
    </NuxtRouterContext.Provider>
  );
};

export const useNuxtRoute = () => {
  const context = useContext(NuxtRouterContext);
  return { path: context.path, fullPath: context.fullPath };
};

export const useNuxtRouter = () => {
  const context = useContext(NuxtRouterContext);
  return { push: context.navigateTo, navigateTo: context.navigateTo };
};

export const navigateTo = (to: NuxtPath | string) => {
  if (typeof window !== 'undefined') {
    window.history.pushState({}, '', to);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
};

export interface NuxtLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: NuxtPath | string;
  activeClass?: string;
  exactActiveClass?: string;
}

export const NuxtLink: React.FC<NuxtLinkProps> = ({
  to,
  children,
  className = '',
  activeClass = 'text-purple-700 font-bold',
  onClick,
  ...props
}) => {
  const { path, navigateTo } = useContext(NuxtRouterContext);
  const isActive = path === to;

  return (
    <a
      href={to}
      onClick={(e) => {
        e.preventDefault();
        navigateTo(to);
        if (onClick) onClick(e);
      }}
      className={`${className} ${isActive ? activeClass : ''}`}
      {...props}
    >
      {children}
    </a>
  );
};

export const NuxtPage: React.FC<{
  routes: Record<NuxtPath, React.ReactNode>;
}> = ({ routes }) => {
  const { path } = useContext(NuxtRouterContext);
  return <>{routes[path] || routes['/']}</>;
};
