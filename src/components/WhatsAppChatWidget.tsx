import {ExternalLink, MessageCircle, Send, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import React, {useEffect, useRef, useState} from 'react';
import {HOTEL_CONTACT, HOTEL_LOGO, buildWhatsAppUrl} from '../data/hotelData';

interface ChatMessage {
  id: string;
  sender: 'guest' | 'desk';
  text: string;
  timestamp: string;
  deliveredViaCloudApi?: boolean;
  waUrl?: string;
}

const QUICK_PROMPTS = [
  'What are your room rates?',
  'Is check-in at 12:00 PM?',
  'Directions to Irhirhi / Oka',
  'Tell me about amenities & dining',
];

function formatTimeNow(): string {
  return new Date().toLocaleTimeString('en-NG', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export const WhatsAppChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [guestName, setGuestName] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'desk',
      text: `Welcome to ${HOTEL_CONTACT.brandName} Front Desk. Text us right here for room rates, availability, directions, or 12:00 PM check-in enquiries — or sync directly to our WhatsApp line (${HOTEL_CONTACT.phoneDisplay}) anytime.`,
      timestamp: formatTimeNow(),
      waUrl: buildWhatsAppUrl('Hello Cavan Hotels, I would like to make an enquiry.'),
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isSending) return;

    const guestMsg: ChatMessage = {
      id: `guest-${Date.now()}`,
      sender: 'guest',
      text: trimmed,
      timestamp: formatTimeNow(),
    };

    setMessages((prev) => [...prev, guestMsg]);
    setInputText('');
    setIsSending(true);

    try {
      const response = await fetch('/api/whatsapp/send', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          guestName: guestName.trim() || undefined,
          message: trimmed,
        }),
      });

      const data = await response.json();
      const deskMsg: ChatMessage = {
        id: `desk-${Date.now()}`,
        sender: 'desk',
        text:
          data.reply ||
          `Thank you for messaging Cavan Hotels. Tap "Deliver directly to WhatsApp" below to open this exact message with our desk on ${HOTEL_CONTACT.phoneDisplay}.`,
        timestamp: formatTimeNow(),
        deliveredViaCloudApi: Boolean(data.deliveredViaCloudApi),
        waUrl: data.waUrl || buildWhatsAppUrl(trimmed),
      };
      setMessages((prev) => [...prev, deskMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `desk-fallback-${Date.now()}`,
          sender: 'desk',
          text: `Your message is ready to send directly to ${HOTEL_CONTACT.phoneDisplay} on WhatsApp.`,
          timestamp: formatTimeNow(),
          waUrl: buildWhatsAppUrl(trimmed),
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const latestGuestText =
    [...messages].reverse().find((m) => m.sender === 'guest')?.text ||
    'Hello Cavan Hotels, I would like to enquire about a stay.';
  const activeWaHref = buildWhatsAppUrl(latestGuestText);

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="Cavan Hotels WhatsApp Live Chat"
            initial={{opacity: 0, y: 16, scale: 0.97}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 12, scale: 0.97}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="mb-3 flex h-[min(540px,78vh)] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-[#D4AF37]/45 bg-[#FBF8F1] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#D4AF37]/35 bg-[#053B38] px-4 py-3.5 text-[#FAF5E8]">
              <div className="flex min-w-0 items-center gap-2.5">
                <img
                  src={HOTEL_LOGO}
                  alt="Cavan Hotels crest"
                  className="h-9 w-9 rounded-lg border border-[#D4AF37]/50 bg-[#042B28] object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="truncate font-serif text-lg font-medium text-[#FAF5E8]">
                    {HOTEL_CONTACT.brandName} Desk
                  </p>
                  <p className="truncate text-xs text-[#E5C76B] tabular-nums">
                    WhatsApp Live Chat · {HOTEL_CONTACT.phoneDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={activeWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Send this conversation directly in WhatsApp"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#D4AF37] px-2.5 text-xs font-semibold text-[#042B28] transition-colors hover:bg-[#E2BD53] whitespace-nowrap"
                >
                  <span>WhatsApp</span>
                  <ExternalLink className="h-3 w-3" />
                </a>

                <button
                  type="button"
                  aria-label="Close live chat"
                  onClick={() => setIsOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-md text-[#CFE0DC] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Optional Name Bar */}
            <div className="border-b border-[#E3D9C4] bg-[#F6F1E6] px-4 py-2">
              <input
                type="text"
                placeholder="Your name (optional, included on WhatsApp)"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full bg-transparent text-xs text-[#042B28] placeholder:text-[#4F6B67] focus:outline-none"
              />
            </div>

            {/* Messages Thread */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto bg-[#F6F1E6]/80 p-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'guest' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.sender === 'guest'
                        ? 'bg-[#053B38] text-[#FAF5E8]'
                        : 'border border-[#D9CEB8] bg-[#FBF8F1] text-[#042B28]'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.sender === 'desk' && msg.waUrl && (
                      <div className="mt-2 border-t border-[#E3D9C4] pt-2">
                        <a
                          href={msg.waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E6B1E] hover:underline"
                        >
                          <span>
                            {msg.deliveredViaCloudApi
                              ? 'Synced to WhatsApp · Open thread'
                              : 'Deliver directly to WhatsApp app'}
                          </span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    )}
                  </div>
                  <span className="mt-1 px-1 text-[11px] text-[#4F6B67] tabular-nums">
                    {msg.timestamp}
                  </span>
                </div>
              ))}
            </div>

            {/* Quick Starters */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-[#E3D9C4] bg-[#FBF8F1] px-3 py-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 rounded-md border border-[#D5C9B0] bg-[#F6F1E6] px-2.5 py-1.5 text-xs font-medium text-[#053B38] whitespace-nowrap transition-colors hover:border-[#D4AF37] hover:bg-[#EAE3D2] cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(inputText);
              }}
              className="flex items-center gap-2 border-t border-[#E3D9C4] bg-[#FBF8F1] p-3"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Write a message to Cavan Hotels…"
                className="min-h-[40px] flex-1 rounded-md border border-[#D5C9B0] bg-[#F6F1E6]/70 px-3 text-sm text-[#042B28] placeholder:text-[#4F6B67] focus:border-[#D4AF37] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isSending}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#053B38] text-[#E5C76B] transition-colors hover:bg-[#074B46] disabled:opacity-50 cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Single Compact Floating WhatsApp Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close WhatsApp live chat' : 'Open WhatsApp live chat'}
        className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#D4AF37]/60 bg-[#053B38] px-5 py-3 text-sm font-semibold text-[#FAF5E8] shadow-lg transition-transform duration-150 hover:scale-[1.02] hover:bg-[#074B46] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      >
        {isOpen ? (
          <X className="h-4 w-4 text-[#E5C76B]" />
        ) : (
          <MessageCircle className="h-4 w-4 text-[#E5C76B]" />
        )}
        <span>{isOpen ? 'Close Chat' : 'WhatsApp Live Chat'}</span>
      </button>
    </div>
  );
};
