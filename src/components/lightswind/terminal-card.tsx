"use client";

import React, { useEffect, useState } from "react";
import { Copy, Terminal, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

/**
 * Terminal Card de Lightswind, sans la coloration syntaxique : elle
 * demandait react-syntax-highlighter pour quelques lignes de shell.
 */
type TerminalCardProps = {
  command: string;
  /** Titre affiché dans la barre du terminal. */
  title?: string;
  className?: string;
};

const TerminalCard: React.FC<TerminalCardProps> = ({ command, title = "Terminal", className }) => {
  const [copied, setCopied] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);

  // Frappe caractère par caractère, pause, puis on recommence.
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (index < command.length) {
      timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + command.charAt(index));
        setIndex((prev) => prev + 1);
      }, 40);
    } else {
      timeout = setTimeout(() => {
        setDisplayedText("");
        setIndex(0);
      }, 2600);
    }

    return () => clearTimeout(timeout);
  }, [index, command]);

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={cn(
        "border rounded-2xl backdrop-blur-md max-w-full overflow-hidden",
        "bg-white/70 border-gray-300 text-black",
        "dark:bg-white/10 dark:border-gray-400/30 dark:text-white",
        className
      )}
    >
      <div className="flex items-center justify-between px-4 py-2.5 bg-gray-100 dark:bg-[#202425] text-sm font-semibold text-gray-700 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-sky-500" />
          {title}
        </div>
        <button
          className="p-1 border rounded transition hover:border-gray-600 dark:hover:border-white text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white cursor-pointer"
          onClick={handleCopy}
          aria-label="Copy to clipboard"
        >
          {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>

      {/* Hauteur réservée : la carte ne saute pas pendant la frappe. */}
      <div className="text-[13px] leading-relaxed font-mono p-4 bg-black text-white min-h-[14rem]">
        <pre className="whitespace-pre-wrap">
          {displayedText}
          <motion.span
            className="inline-block w-1.5 h-4 align-middle bg-white ml-1"
            animate={{ opacity: [0, 1] }}
            transition={{ duration: 0.6, repeat: Infinity }}
          />
        </pre>
      </div>
    </div>
  );
};

export default TerminalCard;
