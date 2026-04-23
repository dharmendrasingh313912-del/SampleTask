"use client";

import assert from "assert";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import useBoolean from "@/hooks/use-boolean/use-boolean";
import { cn } from "@/utils/shadcn/cn";

type Tab = {
  key: string;
  label: string;
  count: number;
  text: string;
};

type DialogTabsProps = {
  tabs: Tab[];
  selectedTab: string;
  onTabChange: (tab: string) => void;
};

function DialogTabs({ tabs, selectedTab, onTabChange }: DialogTabsProps) {
  const [indicatorStyle, setIndicatorStyle] = useState({ width: 0, left: 0 });
  const [enableTransition, { setTrue: enableTransitions }] = useBoolean(false);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Extract the position update logic
  const updateIndicatorPosition = useCallback((tabKey: string) => {
    const selectedButton = tabRefs.current[tabKey];
    assert(selectedButton, `Tab button for ${tabKey} must be present`);

    const { offsetLeft, offsetWidth } = selectedButton;
    setIndicatorStyle({
      width: offsetWidth,
      left: offsetLeft
    });
  }, []);

  // Update indicator position when tab changes using layoutEffect for synchronous updates
  useLayoutEffect(() => {
    const selectedButton = tabRefs.current[selectedTab];
    if (selectedButton) {
      updateIndicatorPosition(selectedTab);
      // Enable transition after first positioning
      if (!enableTransition) {
        // Use setTimeout to ensure the initial position is set before enabling transition
        setTimeout(enableTransitions, 0);
      }
    }
  }, [selectedTab, updateIndicatorPosition, enableTransition, enableTransitions]);

  return (
    <div className="flex flex-col items-start px-8">
      {/* Tabs List */}
      <div className="relative flex flex-row">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            ref={(el) => {
              tabRefs.current[tab.key] = el;
            }}
            onClick={() => onTabChange(tab.key)}
            className={cn(
              "relative cursor-pointer px-4 py-2.5 text-base leading-6",
              selectedTab === tab.key ? "font-bold" : "font-semibold"
            )}
            data-testid={`photo-tab-${tab.key}`}
          >
            {/* Hidden bold text to reserve space */}
            <span className="invisible font-bold" aria-hidden="true">
              {tab.text}
            </span>
            {/* Actual visible text */}
            <span className="absolute inset-0 flex items-center justify-center px-4">{tab.text}</span>
          </button>
        ))}
      </div>

      {/* Active Tab Indicator */}
      <div className="relative h-1 w-full">
        <div
          className={cn("bg-primary absolute h-1", enableTransition && "transition-all duration-300 ease-out")}
          style={{
            width: `${indicatorStyle.width}px`,
            transform: `translateX(${indicatorStyle.left}px)`
          }}
        />
      </div>
    </div>
  );
}

export { DialogTabs, type Tab };
