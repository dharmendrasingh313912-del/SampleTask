"use client";

import { useEffect, useRef, useState } from "react";

type TimeOption = {
  value: string;
  label: string;
};

type TimeSelectProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  options: TimeOption[];
  disabled?: boolean;
  dataTestId: string;
};

function TimeSelect(props: TimeSelectProps) {
  const { value, onChange, placeholder, options, disabled = false, dataTestId } = props;
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);
  const displayText = selectedOption ? selectedOption.label : placeholder;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          if (!disabled) {
            setIsOpen(!isOpen);
          }
        }}
        disabled={disabled}
        className="focus-visible:border-ring-input focus-visible:ring-ring-input flex w-full items-center justify-between rounded-md border border-gray-300 px-3 py-2 text-left transition-all outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50"
        data-testid={dataTestId}
      >
        <span className={value ? "" : "text-gray-500"}>{displayText}</span>
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && !disabled && (
        <div
          className="absolute z-10 mt-1 max-h-[200px] w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg"
          data-testid={`${dataTestId}-dropdown`}
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleSelect(option.value)}
              className={`focus-visible:border-ring focus-visible:ring-ring/50 w-full px-3 py-2 text-left transition-all outline-none hover:bg-gray-100 focus-visible:bg-gray-100 focus-visible:ring-[3px] ${
                option.value === value ? "bg-gray-50 font-medium" : ""
              }`}
              data-testid={`${dataTestId}-option-${option.value}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export { TimeSelect };
