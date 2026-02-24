import React from 'react';
import Markdown from 'react-markdown';

export const MarkdownRenderer = ({ content }: { content: string }) => {
  return (
    <div className="prose prose-invert prose-indigo max-w-none">
      <Markdown
        components={{
          img: ({ node, ...props }) => (
            <img
              {...props}
              className="rounded-lg shadow-lg border border-slate-800 max-h-[400px] object-cover mx-auto"
              referrerPolicy="no-referrer"
            />
          ),
        }}
      >
        {content}
      </Markdown>
    </div>
  );
};
