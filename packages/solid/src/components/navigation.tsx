import { bindNavigationTrack, bindTitleScroll } from "@internal/shared";
import type { ComponentProps, JSX } from "@solidjs/web";
import * as A from "@ui-sdk/solid/accordion";
import * as T from "@ui-sdk/solid/tabs";
import { omit, onSettled } from "solid-js";

function bindSurface(bind: typeof bindNavigationTrack) {
  return (node: HTMLSpanElement) => onSettled(() => bind(node));
}

const trackRef = bindSurface(bindNavigationTrack);
const titleRef = bindSurface(bindTitleScroll);

type Part<P> = Omit<
  P,
  "class" | "children" | "controller" | "orientation" | "as"
> & {
  class?: string;
  children?: JSX.Element;
};

function classes(base: string, custom?: string) {
  return custom ? `${base} ${custom}` : base;
}

export type TabsProps = Part<ComponentProps<typeof T.Tabs>>;
export function Tabs(props: TabsProps): JSX.Element {
  return (
    <T.Tabs
      {...omit(props, "class")}
      class={classes("celadon-tabs", props.class)}
    />
  );
}

export type TabsListProps = Part<ComponentProps<typeof T.TabsList>>;
export function TabsList(props: TabsListProps): JSX.Element {
  return (
    <T.TabsList
      {...omit(props, "class", "children")}
      class={classes("celadon-tabs-list", props.class)}
    >
      {props.children}
      <span ref={trackRef} class="celadon-navigation-glow" aria-hidden="true" />
      <T.TabsIndicator class="celadon-tabs-indicator" />
    </T.TabsList>
  );
}

export type TabsTriggerProps = Part<ComponentProps<typeof T.TabsTab>>;
export function TabsTrigger(props: TabsTriggerProps): JSX.Element {
  return (
    <T.TabsTab
      {...omit(props, "class")}
      class={classes("celadon-tabs-trigger", props.class)}
    />
  );
}

export type TabsContentProps = Part<ComponentProps<typeof T.TabsPanel>>;
export function TabsContent(props: TabsContentProps): JSX.Element {
  return (
    <T.TabsPanel
      {...omit(props, "class")}
      class={classes("celadon-tabs-content", props.class)}
    />
  );
}

export type BottomNavigationProps = TabsListProps;
export function BottomNavigation(props: BottomNavigationProps): JSX.Element {
  return (
    <T.TabsList
      {...omit(props, "class", "children")}
      class={classes("celadon-bottom-navigation celadon-glass", props.class)}
    >
      {props.children}
      <span ref={trackRef} class="celadon-navigation-glow" aria-hidden="true" />
    </T.TabsList>
  );
}

export type BottomNavigationItemProps = TabsTriggerProps;
export function BottomNavigationItem(
  props: BottomNavigationItemProps,
): JSX.Element {
  return (
    <T.TabsTab
      {...omit(props, "class")}
      class={classes("celadon-bottom-navigation-item", props.class)}
    />
  );
}

export type LargeTitleProps = Omit<
  ComponentProps<"header">,
  "style" | "class"
> & {
  title: string;
  scrollProgress?: number;
  class?: string;
  style?: JSX.CSSProperties;
};
export function LargeTitle(props: LargeTitleProps): JSX.Element {
  return (
    <header
      {...omit(props, "class", "style", "title", "scrollProgress", "children")}
      class={classes("celadon-large-title", props.class)}
      style={{
        ...props.style,
        "--celadon-title-progress": props.scrollProgress,
      }}
    >
      <span
        ref={titleRef}
        class="celadon-title-glass celadon-glass"
        aria-hidden="true"
      />
      <h1 class="celadon-title-expanded">{props.title}</h1>
      <span class="celadon-title-compact" aria-hidden="true">
        {props.title}
      </span>
      {props.children}
    </header>
  );
}

export type AccordionProps = Part<ComponentProps<typeof A.Accordion>>;
export function Accordion(props: AccordionProps): JSX.Element {
  return (
    <A.Accordion
      {...omit(props, "class")}
      class={classes("celadon-accordion", props.class)}
    />
  );
}

export type AccordionItemProps = Part<ComponentProps<typeof A.AccordionItem>>;
export function AccordionItem(props: AccordionItemProps): JSX.Element {
  return (
    <A.AccordionItem
      {...omit(props, "class")}
      class={classes("celadon-accordion-item", props.class)}
    />
  );
}

export type AccordionTriggerProps = Part<
  ComponentProps<typeof A.AccordionTrigger>
>;
export function AccordionTrigger(props: AccordionTriggerProps): JSX.Element {
  return (
    <A.AccordionHeader class="celadon-accordion-header">
      <A.AccordionTrigger
        {...omit(props, "class")}
        class={classes("celadon-accordion-trigger", props.class)}
      />
    </A.AccordionHeader>
  );
}

export type AccordionContentProps = Part<
  ComponentProps<typeof A.AccordionPanel>
>;
export function AccordionContent(props: AccordionContentProps): JSX.Element {
  return (
    <A.AccordionPanel
      {...omit(props, "class", "children")}
      class={classes("celadon-accordion-content", props.class)}
    >
      <div class="celadon-accordion-body">{props.children}</div>
    </A.AccordionPanel>
  );
}
