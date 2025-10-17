import React from "react";

import React from "react";

export default function TypingIndicator() {
  try { console.debug('[TypingIndicator] render (gif full)'); } catch (e) {}

  const gifSrc = "https://cdn.builder.io/o/assets%2Fe64dcf4ae3ae4e9c88b0bd1609bcd18e%2Fc19b5ca16b58490fbc4b8d19d26688a4?alt=media&token=94ee8b04-692c-4e20-9f3b-5858966def74&apiKey=e64dcf4ae3ae4e9c88b0bd1609bcd18e";

  // Render GIF directly in chat (not inside a message card). Centered and larger.
  return (
    <div className="w-full flex justify-center items-center message-enter z-20" data-testid="typing-indicator" aria-label="Assistant is typing (search)">
      <div className="w-full flex justify-center">
        <img src={gifSrc} alt="search loading" className="max-w-[640px] w-11/12 h-auto" style={{ display: 'block' }} />
      </div>
    </div>
  );
}
