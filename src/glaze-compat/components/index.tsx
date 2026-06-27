/**
 * Glaze core component polyfills.
 * These replace @glaze/core/components with browser-native equivalents built
 * on Radix UI primitives, matching the exact prop API used by the app.
 */

import * as React from "react";
import {
  Slider as RadixSlider,
  Switch as RadixSwitch,
  Select as RadixSelect,
  Dialog as RadixDialog,
  Tabs as RadixTabs,
  Tooltip as RadixTooltip,
  Separator as RadixSeparator,
} from "radix-ui";
import { cn } from "../utils";

// ─── Tooltip Provider ──────────────────────────────────────────────────────────

export function TooltipProvider({ children }: { children: React.ReactNode }) {
  return (
    <RadixTooltip.Provider delayDuration={400}>{children}</RadixTooltip.Provider>
  );
}

// ─── Toaster ──────────────────────────────────────────────────────────────────

export function Toaster() {
  return null; // No toast system needed for this app
}

// ─── Status ───────────────────────────────────────────────────────────────────

interface StatusProps {
  variant?: "error" | "warning" | "success" | "info";
  children: React.ReactNode;
}

export function Status({ variant = "info", children }: StatusProps) {
  const colors: Record<string, string> = {
    error: "bg-red-500/20 text-red-400 border-red-500/30",
    warning: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    success: "bg-green-500/20 text-green-400 border-green-500/30",
    info: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  };
  return (
    <span className={cn("inline-flex items-center rounded px-2 py-0.5 text-xs border", colors[variant])}>
      {children}
    </span>
  );
}

// ─── ErrorBoundaryView ────────────────────────────────────────────────────────

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundaryView extends React.Component<
  { children?: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children?: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-screen gap-4 p-8">
          <p className="text-strong font-semibold">Something went wrong</p>
          <pre className="text-secondary text-xs max-w-lg overflow-auto">
            {this.state.error?.message}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

// ─── Button ───────────────────────────────────────────────────────────────────

type ButtonVariant = "transparent" | "glass" | "accent" | "secondary" | "filled";
type ButtonSize = "small" | "medium" | "large";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
}

const buttonVariants: Record<ButtonVariant, string> = {
  transparent: "bg-transparent hover:bg-white/8 text-strong",
  glass: "bg-white/10 hover:bg-white/15 backdrop-blur-sm border border-white/15 text-strong",
  accent: "bg-accent hover:bg-accent-hover text-white",
  secondary: "bg-white/10 hover:bg-white/15 border border-separator text-strong",
  filled: "bg-white/12 hover:bg-white/18 border border-separator text-strong",
};

const buttonSizes: Record<ButtonSize, string> = {
  small: "h-7 px-2.5 text-xs gap-1.5 rounded-md",
  medium: "h-8 px-3 text-sm gap-1.5 rounded-lg",
  large: "h-9 px-3.5 text-sm gap-2 rounded-lg",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "secondary", size = "medium", iconOnly = false, className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-colors duration-100",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
          "disabled:opacity-50 disabled:pointer-events-none",
          buttonVariants[variant],
          buttonSizes[size],
          iconOnly && "px-0 aspect-square",
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);
Button.displayName = "Button";

// ─── Separator ────────────────────────────────────────────────────────────────

export function Separator({ className }: { className?: string }) {
  return (
    <RadixSeparator.Root
      className={cn("h-px bg-separator shrink-0", className)}
    />
  );
}

// ─── Slider ───────────────────────────────────────────────────────────────────

interface SliderProps {
  variant?: "filled" | "default";
  size?: "small" | "medium";
  min?: number;
  max?: number;
  step?: number;
  value?: number[];
  onValueChange?: (value: number[]) => void;
  className?: string;
}

export function Slider({
  variant: _variant,
  size = "medium",
  min = 0,
  max = 100,
  step = 1,
  value,
  onValueChange,
  className,
}: SliderProps) {
  const trackH = size === "small" ? "h-1" : "h-1.5";
  const thumbSize = size === "small" ? "size-3.5" : "size-4";
  return (
    <RadixSlider.Root
      className={cn("relative flex items-center select-none touch-none w-full", className)}
      min={min}
      max={max}
      step={step}
      value={value}
      onValueChange={onValueChange}
    >
      <RadixSlider.Track className={cn("bg-separator relative grow rounded-full overflow-hidden", trackH)}>
        <RadixSlider.Range className="absolute bg-accent h-full rounded-full" />
      </RadixSlider.Track>
      <RadixSlider.Thumb
        className={cn(
          "block rounded-full bg-white shadow-md border border-white/20",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
          "hover:scale-110 transition-transform duration-100",
          thumbSize,
        )}
      />
    </RadixSlider.Root>
  );
}

// ─── Switch ───────────────────────────────────────────────────────────────────

interface SwitchProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}

export function Switch({ checked, onCheckedChange, className }: SwitchProps) {
  return (
    <RadixSwitch.Root
      checked={checked}
      onCheckedChange={onCheckedChange}
      className={cn(
        "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full",
        "border-2 border-transparent transition-colors duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
        "data-[state=checked]:bg-accent data-[state=unchecked]:bg-white/20",
        className,
      )}
    >
      <RadixSwitch.Thumb
        className={cn(
          "pointer-events-none block size-4 rounded-full bg-white shadow-md",
          "transition-transform duration-200",
          "data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0",
        )}
      />
    </RadixSwitch.Root>
  );
}

// ─── SegmentedControl ─────────────────────────────────────────────────────────

interface SegmentedControlProps {
  type?: "single";
  size?: "small" | "medium";
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}

export function SegmentedControl({
  value,
  onValueChange,
  size = "medium",
  children,
  className,
}: SegmentedControlProps) {
  return (
    <RadixTabs.Root value={value} onValueChange={onValueChange}>
      <RadixTabs.List
        className={cn(
          "inline-flex items-center bg-control rounded-lg border border-separator p-0.5 gap-0.5",
          size === "small" ? "h-7" : "h-8",
          className,
        )}
      >
        {children}
      </RadixTabs.List>
    </RadixTabs.Root>
  );
}

interface SegmentedControlItemProps {
  value: string;
  children: React.ReactNode;
  disabled?: boolean;
}

export function SegmentedControlItem({ value, children, disabled }: SegmentedControlItemProps) {
  return (
    <RadixTabs.Trigger
      value={value}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center px-2.5 rounded-md text-xs font-medium",
        "transition-all duration-150 text-secondary",
        "data-[state=active]:bg-white/15 data-[state=active]:text-strong data-[state=active]:shadow-sm",
        "hover:text-strong disabled:opacity-40 disabled:pointer-events-none",
        "focus-visible:outline-none",
        "h-full",
      )}
    >
      {children}
    </RadixTabs.Trigger>
  );
}

// ─── Select ───────────────────────────────────────────────────────────────────

interface SelectRootProps {
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

export function Select({ value, onValueChange, children }: SelectRootProps) {
  return (
    <RadixSelect.Root value={value} onValueChange={onValueChange}>
      {children}
    </RadixSelect.Root>
  );
}

interface SelectTriggerProps {
  size?: "small" | "medium";
  children: React.ReactNode;
  className?: string;
}

export function SelectTrigger({ size = "medium", children, className }: SelectTriggerProps) {
  return (
    <RadixSelect.Trigger
      className={cn(
        "inline-flex items-center justify-between w-full gap-1.5",
        "bg-control border border-separator rounded-lg px-2.5",
        "text-small text-strong",
        "hover:bg-white/10 transition-colors duration-100",
        "focus:outline-none focus:ring-2 focus:ring-accent/50",
        "data-[placeholder]:text-secondary",
        size === "small" ? "h-7 text-xs" : "h-8 text-sm",
        className,
      )}
    >
      {children}
      <RadixSelect.Icon>
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="text-secondary opacity-60">
          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </RadixSelect.Icon>
    </RadixSelect.Trigger>
  );
}

export function SelectValue({ placeholder }: { placeholder?: string }) {
  return <RadixSelect.Value placeholder={placeholder} />;
}

export function SelectContent({ children }: { children: React.ReactNode }) {
  return (
    <RadixSelect.Portal>
      <RadixSelect.Content
        position="popper"
        sideOffset={4}
        className={cn(
          "z-50 min-w-[8rem] overflow-hidden rounded-xl",
          "bg-panel border border-separator shadow-xl shadow-black/30",
          "data-[state=open]:animate-in data-[state=closed]:animate-out",
          "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          "data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2",
        )}
      >
        <RadixSelect.Viewport className="p-1">
          {children}
        </RadixSelect.Viewport>
      </RadixSelect.Content>
    </RadixSelect.Portal>
  );
}

interface SelectItemProps {
  value: string;
  children: React.ReactNode;
  disabled?: boolean;
}

export function SelectItem({ value, children, disabled }: SelectItemProps) {
  return (
    <RadixSelect.Item
      value={value}
      disabled={disabled}
      className={cn(
        "relative flex items-center px-2.5 py-1.5 rounded-lg",
        "text-xs text-strong cursor-default select-none",
        "data-[highlighted]:bg-white/10 data-[highlighted]:outline-none",
        "data-[disabled]:opacity-50 data-[disabled]:pointer-events-none",
      )}
    >
      <RadixSelect.ItemText>{children}</RadixSelect.ItemText>
    </RadixSelect.Item>
  );
}

// ─── Dialog ───────────────────────────────────────────────────────────────────

interface DialogRootProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export function Dialog({ open, onOpenChange, children }: DialogRootProps) {
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      {children}
    </RadixDialog.Root>
  );
}

type DialogSize = "sm" | "md" | "lg" | "xl" | "2xl";

const dialogSizes: Record<DialogSize, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
};

export function DialogContent({
  size = "md",
  children,
  className,
}: {
  size?: DialogSize;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
      <RadixDialog.Content
        className={cn(
          "fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2",
          "w-full bg-panel border border-separator rounded-2xl shadow-2xl shadow-black/50",
          "flex flex-col max-h-[85vh]",
          "data-[state=open]:animate-in data-[state=closed]:animate-out",
          "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          dialogSizes[size],
          className,
        )}
      >
        {children}
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
}

export function DialogHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-5 pt-5 pb-4 border-b border-separator shrink-0">
      {children}
    </div>
  );
}

export function DialogTitle({ children }: { children: React.ReactNode }) {
  return (
    <RadixDialog.Title className="text-strong font-semibold text-sm">
      {children}
    </RadixDialog.Title>
  );
}

export function DialogBody({ children }: { children: React.ReactNode }) {
  return <div className="px-5 py-4 flex-1 overflow-y-auto">{children}</div>;
}

export function DialogFooter({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-5 py-4 border-t border-separator flex items-center justify-end gap-2 shrink-0">
      {children}
    </div>
  );
}

// ─── TabsRoot / Tabs / TabsTrigger ────────────────────────────────────────────

interface TabsRootProps {
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

export function TabsRoot({ value, onValueChange, children }: TabsRootProps) {
  return (
    <RadixTabs.Root value={value} onValueChange={onValueChange}>
      {children}
    </RadixTabs.Root>
  );
}

type TabsVariant = "filled" | "underline";

interface TabsProps {
  variant?: TabsVariant;
  size?: "small" | "medium";
  children: React.ReactNode;
  className?: string;
}

export function Tabs({ variant = "underline", size = "medium", children, className }: TabsProps) {
  if (variant === "filled") {
    return (
      <RadixTabs.List
        className={cn(
          "inline-flex items-center bg-control rounded-lg border border-separator p-0.5 gap-0.5",
          size === "small" ? "h-7" : "h-8",
          className,
        )}
      >
        {children}
      </RadixTabs.List>
    );
  }
  return (
    <RadixTabs.List
      className={cn(
        "inline-flex items-center border-b border-separator gap-4",
        className,
      )}
    >
      {children}
    </RadixTabs.List>
  );
}

interface TabsTriggerProps {
  value: string;
  children: React.ReactNode;
  disabled?: boolean;
}

export function TabsTrigger({ value, children, disabled }: TabsTriggerProps) {
  return (
    <RadixTabs.Trigger
      value={value}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center px-2.5 rounded-md text-xs font-medium",
        "transition-all duration-150 text-secondary",
        "data-[state=active]:bg-white/15 data-[state=active]:text-strong data-[state=active]:shadow-sm",
        "hover:text-strong disabled:opacity-40 disabled:pointer-events-none",
        "focus-visible:outline-none",
        "h-full",
      )}
    >
      {children}
    </RadixTabs.Trigger>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

export function Sidebar({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-full bg-sidebar-bg border-r border-separator overflow-hidden">
      {children}
    </div>
  );
}

export function SidebarList({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex-1 overflow-y-auto py-2">
      {children}
    </div>
  );
}

export function SidebarListGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-1">
      <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-secondary/60">
        {title}
      </div>
      <div>{children}</div>
    </div>
  );
}

interface SidebarListItemProps {
  title: string;
  icon?: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
}

export function SidebarListItem({ title, icon, selected, onClick }: SidebarListItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-2.5 px-3 py-1.5 text-left text-xs transition-colors duration-100",
        "rounded-lg mx-1",
        "hover:bg-white/8",
        selected
          ? "bg-accent/15 text-accent font-medium"
          : "text-secondary hover:text-strong",
      )}
      style={{ width: "calc(100% - 8px)" }}
    >
      {icon && <span className="shrink-0 opacity-70">{icon}</span>}
      <span className="truncate">{title}</span>
    </button>
  );
}

// ─── SplitView ────────────────────────────────────────────────────────────────

interface SplitViewSize {
  default: number;
  min: number;
  max: number;
}

interface SplitViewProps {
  storageKey?: string;
  className?: string;
  sidebar?: React.ReactNode;
  sidebarSize?: SplitViewSize;
  inspector?: React.ReactNode;
  inspectorSize?: SplitViewSize;
  children: React.ReactNode;
}

export function SplitView({
  storageKey,
  className,
  sidebar,
  sidebarSize = { default: 220, min: 180, max: 300 },
  inspector,
  inspectorSize = { default: 300, min: 260, max: 380 },
  children,
}: SplitViewProps) {
  const storagePrefix = storageKey ?? "split-view";

  const [sidebarW, setSidebarW] = React.useState(() => {
    const stored = localStorage.getItem(`${storagePrefix}:sidebar`);
    return stored ? Number(stored) : sidebarSize.default;
  });

  const [inspectorW, setInspectorW] = React.useState(() => {
    const stored = localStorage.getItem(`${storagePrefix}:inspector`);
    return stored ? Number(stored) : inspectorSize.default;
  });

  const startDrag = (
    e: React.MouseEvent,
    kind: "sidebar" | "inspector",
  ) => {
    e.preventDefault();
    const startX = e.clientX;
    const startW = kind === "sidebar" ? sidebarW : inspectorW;
    const cfg = kind === "sidebar" ? sidebarSize : inspectorSize;
    const set = kind === "sidebar" ? setSidebarW : setInspectorW;
    const dir = kind === "sidebar" ? 1 : -1;

    const onMove = (ev: MouseEvent) => {
      const w = Math.min(cfg.max, Math.max(cfg.min, startW + dir * (ev.clientX - startX)));
      set(w);
      localStorage.setItem(`${storagePrefix}:${kind}`, String(w));
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  return (
    <div className={cn("flex h-full overflow-hidden", className)}>
      {sidebar && (
        <>
          <div style={{ width: sidebarW, minWidth: sidebarW }} className="h-full overflow-hidden">
            {sidebar}
          </div>
          <div
            className="w-px cursor-col-resize bg-separator hover:bg-accent/60 transition-colors relative group"
            onMouseDown={(e) => startDrag(e, "sidebar")}
          >
            <div className="absolute inset-y-0 -inset-x-1 group-hover:bg-accent/20 transition-colors" />
          </div>
        </>
      )}

      <div className="flex-1 h-full overflow-hidden min-w-0">
        {children}
      </div>

      {inspector && (
        <>
          <div
            className="w-px cursor-col-resize bg-separator hover:bg-accent/60 transition-colors relative group"
            onMouseDown={(e) => startDrag(e, "inspector")}
          >
            <div className="absolute inset-y-0 -inset-x-1 group-hover:bg-accent/20 transition-colors" />
          </div>
          <div style={{ width: inspectorW, minWidth: inspectorW }} className="h-full overflow-hidden">
            {inspector}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Toolbar ──────────────────────────────────────────────────────────────────

type ToolbarPosition = "top" | "bottom";

export function Toolbar({
  position = "top",
  children,
  className,
}: {
  position?: ToolbarPosition;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      data-toolbar
      className={cn(
        "flex flex-col shrink-0 border-separator bg-panel/80 backdrop-blur-sm",
        position === "top" ? "border-b" : "border-t",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function ToolbarRow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 px-3 h-11 min-w-0", className)}>
      {children}
    </div>
  );
}

export function ToolbarTitle({ children }: { children: React.ReactNode }) {
  return <span className="text-strong font-semibold text-sm truncate flex-1">{children}</span>;
}

export function ToolbarActions({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-1 ml-auto shrink-0">{children}</div>;
}

// ─── EmptyState ───────────────────────────────────────────────────────────────

export function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 p-8 text-center">
      {children}
    </div>
  );
}

export function EmptyStateTitle({ children }: { children: React.ReactNode }) {
  return <p className="text-strong font-medium text-sm">{children}</p>;
}

export function EmptyStateDescription({ children }: { children: React.ReactNode }) {
  return <p className="text-secondary text-xs max-w-xs">{children}</p>;
}
