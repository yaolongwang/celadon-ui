import { bindNavigationTrack, bindTitleScroll } from "@internal/shared";
import * as A from "@ui-sdk/react/accordion";
import * as T from "@ui-sdk/react/tabs";
import type {
  ComponentProps,
  CSSProperties,
  ElementType,
  ReactNode,
} from "react";

type Part<C extends ElementType> = Omit<
  ComponentProps<C>,
  "className" | "render" | "children" | "controller" | "orientation"
> & {
  className?: string;
  children?: ReactNode;
};

function classes(base: string, custom?: string) {
  return custom ? `${base} ${custom}` : base;
}

export type TabsProps = Part<typeof T.Tabs>;
export function Tabs({ className, ...props }: TabsProps) {
  return <T.Tabs {...props} className={classes("celadon-tabs", className)} />;
}

export type TabsListProps = Part<typeof T.TabsList>;
export function TabsList({ className, children, ...props }: TabsListProps) {
  return (
    <T.TabsList {...props} className={classes("celadon-tabs-list", className)}>
      {children}
      <span
        ref={bindNavigationTrack}
        className="celadon-navigation-glow"
        aria-hidden="true"
      />
      <T.TabsIndicator className="celadon-tabs-indicator" />
    </T.TabsList>
  );
}

export type TabsTriggerProps = Part<typeof T.TabsTab>;
export function TabsTrigger({ className, ...props }: TabsTriggerProps) {
  return (
    <T.TabsTab
      {...props}
      className={classes("celadon-tabs-trigger", className)}
    />
  );
}

export type TabsContentProps = Part<typeof T.TabsPanel>;
export function TabsContent({ className, ...props }: TabsContentProps) {
  return (
    <T.TabsPanel
      {...props}
      className={classes("celadon-tabs-content", className)}
    />
  );
}

export type BottomNavigationProps = TabsListProps;
export function BottomNavigation({
  className,
  children,
  ...props
}: BottomNavigationProps) {
  return (
    <T.TabsList
      {...props}
      className={classes("celadon-bottom-navigation celadon-glass", className)}
    >
      {children}
      <span
        ref={bindNavigationTrack}
        className="celadon-navigation-glow"
        aria-hidden="true"
      />
    </T.TabsList>
  );
}

export type BottomNavigationItemProps = TabsTriggerProps;
export function BottomNavigationItem({
  className,
  ...props
}: BottomNavigationItemProps) {
  return (
    <T.TabsTab
      {...props}
      className={classes("celadon-bottom-navigation-item", className)}
    />
  );
}

export type LargeTitleProps = ComponentProps<"header"> & {
  title: string;
  scrollProgress?: number;
};
export function LargeTitle({
  title,
  scrollProgress,
  className,
  style,
  children,
  ...props
}: LargeTitleProps) {
  return (
    <header
      {...props}
      className={classes("celadon-large-title", className)}
      style={
        {
          ...style,
          "--celadon-title-progress": scrollProgress,
        } as CSSProperties
      }
    >
      <span
        ref={bindTitleScroll}
        className="celadon-title-glass celadon-glass"
        aria-hidden="true"
      />
      <h1 className="celadon-title-expanded">{title}</h1>
      <span className="celadon-title-compact" aria-hidden="true">
        {title}
      </span>
      {children}
    </header>
  );
}

export type AccordionProps = Part<typeof A.Accordion>;
export function Accordion({ className, ...props }: AccordionProps) {
  return (
    <A.Accordion
      {...props}
      className={classes("celadon-accordion", className)}
    />
  );
}

export type AccordionItemProps = Part<typeof A.AccordionItem>;
export function AccordionItem({ className, ...props }: AccordionItemProps) {
  return (
    <A.AccordionItem
      {...props}
      className={classes("celadon-accordion-item", className)}
    />
  );
}

export type AccordionTriggerProps = Part<typeof A.AccordionTrigger>;
export function AccordionTrigger({
  className,
  ...props
}: AccordionTriggerProps) {
  return (
    <A.AccordionHeader className="celadon-accordion-header">
      <A.AccordionTrigger
        {...props}
        className={classes("celadon-accordion-trigger", className)}
      />
    </A.AccordionHeader>
  );
}

export type AccordionContentProps = Part<typeof A.AccordionPanel>;
export function AccordionContent({
  className,
  children,
  ...props
}: AccordionContentProps) {
  return (
    <A.AccordionPanel
      {...props}
      className={classes("celadon-accordion-content", className)}
    >
      <div className="celadon-accordion-body">{children}</div>
    </A.AccordionPanel>
  );
}
