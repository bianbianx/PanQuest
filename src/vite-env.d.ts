/// <reference lib="dom" />
/// <reference lib="dom.iterable" />

declare namespace JSX {
  type Element = any;
  type ElementClass = any;
  interface IntrinsicElements {
    [elemName: string]: any;
  }
  interface IntrinsicAttributes {
    key?: any;
  }
}

declare module 'react' {
  export type ReactNode = any;
  export type FC<P = {}> = (props: P) => any;
  export type FormEvent<T = Element> = any;
  export type MouseEvent<T = Element> = any;
  export type ChangeEvent<T = Element> = any;
  export type KeyboardEvent<T = Element> = any;
  export type PointerEvent<T = Element> = any;
  export type TouchEvent<T = Element> = any;
  export type SyntheticEvent<T = Element> = any;
  export type CSSProperties = Record<string, any>;
  export type RefObject<T> = { current: T | null };

  export function useState<T>(initialState: T | (() => T)): [T, (value: T | ((prev: T) => T)) => void];
  export function useState<T = undefined>(): [T | undefined, (value: T | undefined | ((prev: T | undefined) => T | undefined)) => void];
  export function useEffect(effect: () => void | (() => void), deps?: readonly any[]): void;
  export function useMemo<T>(factory: () => T, deps: readonly any[]): T;
  export function useCallback<T extends (...args: any[]) => any>(callback: T, deps: readonly any[]): T;
  export function useRef<T>(initialValue: T): { current: T };
  export function useRef<T>(initialValue: T | null): { current: T | null };
  export function useRef<T = undefined>(): { current: T | undefined };
  export function createElement(type: any, props?: any, ...children: any[]): any;
  export const Fragment: any;

  const React: {
    useState: typeof useState;
    useEffect: typeof useEffect;
    useMemo: typeof useMemo;
    useCallback: typeof useCallback;
    useRef: typeof useRef;
    createElement: typeof createElement;
    Fragment: any;
    FC: any;
    [key: string]: any;
  };
  export default React;

  export namespace JSX {
    type Element = any;
    interface IntrinsicElements {
      [elemName: string]: any;
    }
    interface IntrinsicAttributes {
      key?: any;
    }
  }
}

declare module 'react/jsx-runtime' {
  export function jsx(type: any, props: any, key?: any): any;
  export function jsxs(type: any, props: any, key?: any): any;
  export const Fragment: any;
  export namespace JSX {
    type Element = any;
    interface IntrinsicElements {
      [elemName: string]: any;
    }
    interface IntrinsicAttributes {
      key?: any;
    }
  }
}

declare module 'react/jsx-dev-runtime' {
  export function jsxDEV(type: any, props: any, key?: any, isStaticChildren?: boolean, source?: any, self?: any): any;
  export const Fragment: any;
  export namespace JSX {
    type Element = any;
    interface IntrinsicElements {
      [elemName: string]: any;
    }
    interface IntrinsicAttributes {
      key?: any;
    }
  }
}

declare module 'react-dom/client' {
  export function createRoot(container: Element | DocumentFragment): {
    render(children: any): void;
    unmount(): void;
  };
}

declare module 'lucide-react' {
  export type LucideIcon = (props?: any) => any;
  export const X: LucideIcon;
  export const Headphones: LucideIcon;
  export const Search: LucideIcon;
  export const Play: LucideIcon;
  export const Pause: LucideIcon;
  export const ExternalLink: LucideIcon;
  export const Volume2: LucideIcon;
  export const VolumeX: LucideIcon;
  export const BookOpen: LucideIcon;
  export const Layers: LucideIcon;
  export const ClipboardCheck: LucideIcon;
  export const MessageSquare: LucideIcon;
  export const ChevronDown: LucideIcon;
  export const ChevronUp: LucideIcon;
  export const ChevronLeft: LucideIcon;
  export const ChevronRight: LucideIcon;
  export const Award: LucideIcon;
  export const PenTool: LucideIcon;
  export const Check: LucideIcon;
  export const ArrowRight: LucideIcon;
  export const Flame: LucideIcon;
  export const Star: LucideIcon;
  export const Bot: LucideIcon;
  export const Trophy: LucideIcon;
  export const Sparkles: LucideIcon;
  export const Settings: LucideIcon;
  export const HelpCircle: LucideIcon;
  export const User: LucideIcon;
  export const LogIn: LucideIcon;
  export const LogOut: LucideIcon;
  export const RefreshCw: LucideIcon;
  export const RotateCcw: LucideIcon;
  export const Eye: LucideIcon;
  export const EyeOff: LucideIcon;
  export const Send: LucideIcon;
  export const Trash2: LucideIcon;
  export const Bookmark: LucideIcon;
  export const BookmarkCheck: LucideIcon;
  export const CheckCircle: LucideIcon;
  export const CheckCircle2: LucideIcon;
  export const XCircle: LucideIcon;
  export const AlertCircle: LucideIcon;
  export const Compass: LucideIcon;
  export const Keyboard: LucideIcon;
  export const Moon: LucideIcon;
  export const Sun: LucideIcon;
  export const Globe: LucideIcon;
  export const Shield: LucideIcon;
  export const Mail: LucideIcon;
  export const Lock: LucideIcon;
  export const Filter: LucideIcon;
  export const Download: LucideIcon;
  export const Upload: LucideIcon;
  export const Info: LucideIcon;
  export const Zap: LucideIcon;
  export const Heart: LucideIcon;
  export const Map: LucideIcon;
  export const GraduationCap: LucideIcon;
  export const Mic: LucideIcon;
  export const Music: LucideIcon;
  export const FileText: LucideIcon;
  export const ListChecks: LucideIcon;
}

declare module 'motion/react' {
  export const motion: any;
  export const AnimatePresence: any;
}

declare module '@google/genai' {
  export class GoogleGenAI {
    constructor(options?: any);
    models: any;
  }
}

declare module 'express' {
  function express(): any;
  namespace express {
    function json(options?: any): any;
    function static(root: string, options?: any): any;
  }
  export default express;
}

declare module 'vite' {
  export function createServer(options?: any): Promise<any>;
  export function defineConfig(config: any): any;
  export function loadEnv(mode: string, envDir: string, prefixes?: string | string[]): Record<string, string>;
}

declare module '@vitejs/plugin-react' {
  const react: (options?: any) => any;
  export default react;
}

declare module '@tailwindcss/vite' {
  const tailwindcss: (options?: any) => any;
  export default tailwindcss;
}

declare module 'dotenv' {
  export function config(options?: any): any;
  const dotenv: { config: typeof config };
  export default dotenv;
}

declare module '*.jpg' {
  const src: string;
  export default src;
}
declare module '*.jpeg' {
  const src: string;
  export default src;
}
declare module '*.png' {
  const src: string;
  export default src;
}
declare module '*.svg' {
  const src: string;
  export default src;
}
declare module '*.webp' {
  const src: string;
  export default src;
}
declare module '*.css' {}

declare var process: {
  env: Record<string, string | undefined>;
  cwd(): string;
  argv: string[];
  exit(code?: number): never;
};
