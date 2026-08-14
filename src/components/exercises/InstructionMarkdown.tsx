import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

interface InstructionMarkdownProps {
  instruction?: string;
  defaultText?: string;
  className?: string;
  isDark?: boolean;
}

export default function InstructionMarkdown({
  instruction,
  defaultText = "",
  className = "",
  isDark = false,
}: InstructionMarkdownProps) {
  const content = instruction || defaultText;
  if (!content) return null;

  return (
    <div
      className={`text-sm sm:text-base leading-snug markdown-body overflow-x-auto flex-1 ${
        isDark ? "text-slate-200" : "text-slate-800"
      } ${className}`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          table: ({ children }) => (
            <div
              className={`overflow-x-auto my-3 rounded-xl border ${
                isDark ? "border-slate-700/80 shadow-md" : "border-slate-200 shadow-sm"
              }`}
            >
              <table className="w-full text-left border-collapse text-sm min-w-full">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead
              className={`${
                isDark
                  ? "bg-slate-800/90 text-amber-400 border-slate-700"
                  : "bg-slate-100 text-slate-900 border-slate-200"
              } font-bold border-b`}
            >
              {children}
            </thead>
          ),
          tbody: ({ children }) => (
            <tbody
              className={`divide-y ${
                isDark
                  ? "divide-slate-700/60 bg-slate-900/40 text-slate-200"
                  : "divide-slate-200 bg-white text-slate-800"
              } font-normal`}
            >
              {children}
            </tbody>
          ),
          tr: ({ children }) => (
            <tr
              className={
                isDark
                  ? "hover:bg-slate-800/60 transition-colors"
                  : "hover:bg-slate-50 transition-colors"
              }
            >
              {children}
            </tr>
          ),
          th: ({ children }) => (
            <th
              className={`px-4 py-2.5 font-bold border-r last:border-r-0 align-top ${
                isDark
                  ? "border-slate-700/80 text-amber-400"
                  : "border-slate-200 text-slate-900"
              }`}
            >
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td
              className={`px-4 py-2 border-r last:border-r-0 align-top ${
                isDark
                  ? "border-slate-700/80 text-slate-200"
                  : "border-slate-200 text-slate-800"
              }`}
            >
              {children}
            </td>
          ),
          p: ({ children }) => (
            <p
              className={`mb-2 last:mb-0 leading-relaxed font-semibold ${
                isDark ? "text-slate-200" : "text-slate-800"
              }`}
            >
              {children}
            </p>
          ),
          h1: ({ children }) => (
            <h1
              className={`text-xl font-bold my-2 border-b pb-1 ${
                isDark ? "text-white border-slate-700" : "text-slate-900 border-slate-200"
              }`}
            >
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2
              className={`text-lg font-bold my-2 ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3
              className={`text-base font-bold my-1.5 ${
                isDark ? "text-slate-200" : "text-slate-800"
              }`}
            >
              {children}
            </h3>
          ),
          blockquote: ({ children }) => (
            <blockquote
              className={`border-l-4 pl-3 py-1 my-2 italic rounded-r-lg ${
                isDark
                  ? "border-amber-500 bg-amber-950/40 text-amber-200"
                  : "border-amber-500 bg-amber-50 text-slate-800"
              }`}
            >
              {children}
            </blockquote>
          ),
          ul: ({ children }) => (
            <ul
              className={`list-disc list-inside space-y-1 my-2 pl-2 ${
                isDark ? "text-slate-200" : "text-slate-800"
              }`}
            >
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol
              className={`list-decimal list-inside space-y-1 my-2 pl-2 ${
                isDark ? "text-slate-200" : "text-slate-800"
              }`}
            >
              {children}
            </ol>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 hover:underline"
            >
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
