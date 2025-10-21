"use client";

import { useCallback, useMemo } from "react";
import dynamic from "next/dynamic";
import "easymde/dist/easymde.min.css";

const SimpleMDE = dynamic(() => import("react-simplemde-editor"), {
  ssr: false,
});

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function MarkdownEditor({
  value,
  onChange,
  placeholder = "Write your content here in Markdown...",
}: MarkdownEditorProps) {
  const onChangeCallback = useCallback((value: string) => {
    onChange(value);
  }, [onChange]);

  const options = useMemo(
    () => ({
      spellChecker: false,
      placeholder,
      status: false,
      toolbar: [
        "bold",
        "italic",
        "heading",
        "|",
        "quote",
        "unordered-list",
        "ordered-list",
        "|",
        "link",
        "image",
        "code",
        "table",
        "|",
        "preview",
        "side-by-side",
        "fullscreen",
        "|",
        "guide",
      ],
      minHeight: "400px",
      maxHeight: "600px",
    }),
    [placeholder]
  );

  return (
    <div className="markdown-editor">
      <SimpleMDE value={value} onChange={onChangeCallback} options={options as any} />
    </div>
  );
}

