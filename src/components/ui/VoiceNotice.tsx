"use client";

import { AlertTriangle } from "lucide-react";
import { useT } from "@/i18n";
import { useTurkishVoices } from "@/lib/speech";

/** Honest notice when the device has no Turkish text-to-speech voice. */
export function VoiceNotice({ compact = false }: { compact?: boolean }) {
  const { t } = useT();
  const { voices, ready, supported } = useTurkishVoices();
  if (!ready || (supported && voices.length > 0)) return null;
  return (
    <div className={`mb-4 flex items-start gap-2 rounded-xl border border-gold/40 bg-gold-soft/70 ${compact ? "px-3 py-2 text-xs" : "p-4 text-sm"}`} role="note">
      <AlertTriangle size={compact ? 14 : 18} className="mt-0.5 shrink-0 text-gold-ink" />
      <span>{supported ? t("tts.noVoice") : t("tts.unsupported")}</span>
    </div>
  );
}
