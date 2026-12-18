"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useRef, useMemo, useEffect, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { useFormContext, Controller } from "react-hook-form";
import type { IJodit } from "jodit/types";
const JoditEditor = dynamic(() => import("jodit-react"), {
  ssr: false,
  loading: () => (
    <div className="h-[300px] w-full bg-gray-50 animate-pulse rounded-md border border-gray-200"></div>
  ),
});

// Define interface for props with clear types
interface TextEditorProps {
  name: string;
  placeholder?: string;
  label?: string;
  requiredMessage?: string;
  height?: number;
  initialValue?: string;
  disabled?: boolean;
  toolbarPreset?: "minimal" | "basic" | "full" | "custom";
  customButtons?: string[];
  extraButtons?: string[];
  spellcheck?: boolean;
  className?: string;
  customConfig?: Record<string, unknown>;
  theme?: "default" | "dark";
  autofocus?: boolean;
  direction?: "ltr" | "rtl";
  cleanHTML?: boolean;
  limitChars?: number;
  limitWords?: number;
  allowResizeY?: boolean;
  tabIndex?: number;
}

const TextEditor: React.FC<TextEditorProps> = ({
  name,
  placeholder = "Start typing...",
  label,
  requiredMessage,
  height = 300,
  initialValue = "",
  disabled = false,
  toolbarPreset = "basic",
  customButtons = [],
  extraButtons = [],
  spellcheck = true,
  className = "",
  customConfig = {},
  theme = "default",
  autofocus = false,
  direction = "ltr",
  cleanHTML = true,
  limitChars,
  limitWords,
  allowResizeY = false,
  tabIndex = 1,
}) => {
  const editor = useRef<any | null>(null);
  const joditInstance = useRef<IJodit | null>(null);
  const { control } = useFormContext();
  const [isReady, setIsReady] = useState(false);

  const countStats = useCallback((html: string) => {
    const div = document.createElement("div");
    div.innerHTML = html || "";
    const text = div.textContent || div.innerText || "";
    return {
      charCount: text.trim().length,
      wordCount: text.trim() ? text.trim().split(/\s+/).length : 0,
    };
  }, []);

  const toolbarPresets = useMemo(() => ({
    minimal: ["bold", "italic", "underline", "|", "ul", "ol", "|", "link", "|", "undo", "redo"],
    basic: [
      "bold", "italic", "underline", "strikethrough", "|",
      "ul", "ol", "indent", "outdent", "|",
      "font", "fontsize", "paragraph", "brush", "|",
      "link", "image", "table", "|",
      "align", "|", "undo", "redo", "|", "source"
    ],
    full: [
      "source", "|", "bold", "strikethrough", "underline", "italic", "|",
      "superscript", "subscript", "|", "ul", "ol", "|",
      "outdent", "indent", "|", "font", "fontsize", "brush", "paragraph", "|",
      "image", "video", "table", "link", "|", "align", "undo", "redo", "|",
      "hr", "eraser", "copyformat", "|", "symbol", "fullsize", "print"
    ],
    custom: customButtons
  }), [customButtons]);

  const selectedButtons = useMemo(() => [...toolbarPresets[toolbarPreset], ...extraButtons], [
    toolbarPreset, toolbarPresets, extraButtons
  ]);

  const config = useMemo(() => ({
    readonly: disabled,
    statusbar: true,
    placeholder,
    height,
    buttons: selectedButtons,
    spellcheck,
    direction,
    theme,
    toolbarSticky: true,
    limitWords,
    limitChars,
    allowResizeY,
    cleanHTML: {
      cleanOnPaste: cleanHTML,
      removeEmptyElements: true,
      replaceNBSP: true,
    },
    autofocus,
    events: {
      afterInit: (jodit: IJodit) => {
        joditInstance.current = jodit;
        setIsReady(true);
      },
      change: (newContent: string) => countStats(newContent),
    },
    ...customConfig,
  }), [
    disabled, placeholder, height, selectedButtons, spellcheck, direction,
    theme, cleanHTML, autofocus, limitWords, limitChars, allowResizeY, countStats, customConfig
  ]);

  useEffect(() => {
    if (isReady && initialValue && joditInstance.current) {
      joditInstance.current.value = initialValue;
    }
  }, [initialValue, isReady]);

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label} {requiredMessage && <span className="text-red-500">*</span>}
        </label>
      )}
      <Controller
        name={name}
        control={control}
        defaultValue={initialValue}
        render={({ field: { onChange, value, onBlur }, fieldState: { error } }) => (
          <div>
            <div className={`border rounded-md ${error ? "border-red-500" : "border-gray-300"}`}>
              <JoditEditor
                ref={editor}
                value={value || ""}
                config={config}
                tabIndex={tabIndex}
                onBlur={(newContent) => {
                  onBlur();
                  onChange(newContent);
                }}
                onChange={onChange}
              />
            </div>
            {error && <p className="text-sm text-red-600">{error.message}</p>}
          </div>
        )}
      />
    </div>
  );
};

export default TextEditor;
