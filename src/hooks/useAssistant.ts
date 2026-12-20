import { useCallback, useEffect, useRef, useState } from 'react';
import {
  assistantWelcome,
  quickQuestionKeys,
  quickQuestions,
  replyKeywords,
  scriptedReplies } from
'../data/assistant';
import type { AssistantReply } from '../data/assistant';
import type { NavItem } from '../types/content';

export interface ChatMessage {
  id: string;
  from: 'assistant' | 'visitor';
  text: string;
  links?: NavItem[];
}

let counter = 0;
const nextId = () => `msg-${Date.now()}-${counter += 1}`;

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Routes a visitor message to a scripted reply — no AI backend involved. */
function resolveReply(text: string): AssistantReply {
  const quickKey = quickQuestionKeys[text];
  if (quickKey) return scriptedReplies[quickKey];
  const lower = text.toLowerCase();
  const match = replyKeywords.find(({ words }) =>
  words.some((word) => new RegExp(`\\b${escapeRegExp(word)}\\b`).test(lower))
  );
  return scriptedReplies[match?.key ?? 'fallback'];
}

export function useAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
  { id: 'welcome', from: 'assistant', text: assistantWelcome }]
  );
  const [suggestions, setSuggestions] = useState<string[]>(quickQuestions);
  const [typing, setTyping] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || typing) return;
      setMessages((current) => [...current, { id: nextId(), from: 'visitor', text }]);
      setSuggestions([]);
      setTyping(true);

      const reply = resolveReply(text);
      timer.current = window.setTimeout(() => {
        setTyping(false);
        setMessages((current) => [
        ...current,
        { id: nextId(), from: 'assistant', text: reply.text, links: reply.links }]
        );
        setSuggestions(reply.suggestions ?? quickQuestions.filter((question) => question !== text));
      }, 900);
    },
    [typing]
  );

  return { messages, suggestions, typing, send };
}