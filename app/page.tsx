"use client";
import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkBreaks from "remark-breaks"; // 👈 ADD THIS IMPORT
import { Pencil, Eye, Trash2, Save } from "lucide-react"; 

export default function PremiumNotepad() {
  const [note, setNote] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("dignity-note-v2");
    if (saved) setNote(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("dignity-note-v2", note);
  }, [note]);

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-400 selection:bg-blue-500/30">
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      
      <div className="max-w-[1600px] mx-auto h-screen flex flex-col p-6 gap-6">
        
        {/* HEADER */}
        <header className="flex justify-between items-center px-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.4)]">
              <Pencil size={16} className="text-white" />
            </div>
            <h1 className="text-xl font-medium tracking-tight text-zinc-100">Dignity <span className="text-zinc-500">Editor</span></h1>
          </div>
          
          <button 
            onClick={() => setNote("")}
            className="flex items-center gap-2 px-4 py-2 text-xs font-medium hover:bg-red-950/30 hover:text-red-400 border border-transparent hover:border-red-900/50 rounded-full transition-all"
          >
            <Trash2 size={14} /> Clear Canvas
          </button>
        </header>

        {/* WORKSPACE */}
        <div className="flex-1 flex gap-6 overflow-hidden">
          
          {/* EDITOR SECTION */}
          <section className="flex-1 flex flex-col gap-3 group">
            <div className="flex items-center gap-2 px-1 text-[10px] font-bold uppercase tracking-widest text-zinc-600 group-focus-within:text-blue-500 transition-colors">
              <Pencil size={12} /> Source
            </div>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="# Hello World..."
              className="flex-1 w-full p-8 bg-zinc-900/40 border border-zinc-800/50 rounded-3xl outline-none focus:border-blue-500/40 focus:bg-zinc-900/60 transition-all resize-none text-zinc-200 font-mono text-sm leading-relaxed"
            />
          </section>

          {/* PREVIEW SECTION (MARKDOWN) */}
          <section className="flex-1 flex flex-col gap-3">
            <div className="flex items-center gap-2 px-1 text-[10px] font-bold uppercase tracking-widest text-zinc-600">
              <Eye size={12} /> Rendered Preview
            </div>
            <div className="flex-1 p-8 bg-zinc-900/20 border border-zinc-800/20 rounded-3xl overflow-auto prose prose-invert prose-blue prose-sm max-w-none shadow-inner">
              {note ? (
                /* 👇 ADD THE remarkPlugins PROP HERE */
                <ReactMarkdown remarkPlugins={[remarkBreaks]}>{note}</ReactMarkdown>
              ) : (
                <p className="text-zinc-700 italic">Output will appear here...</p>
              )}
            </div>
          </section>
        </div>

        {/* FOOTER STATS */}
        <footer className="flex justify-center border-t border-zinc-900 pt-4">
           <div className="px-4 py-1 bg-zinc-900/50 rounded-full border border-zinc-800 text-[10px] text-zinc-500 flex gap-4">
              <span>{note.length} characters</span>
              <span className="text-zinc-800">|</span>
              <span>{note.split(/\s+/).filter(Boolean).length} words</span>
           </div>
        </footer>
      </div>
    </main>
  );
}