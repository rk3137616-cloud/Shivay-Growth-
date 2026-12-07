import { useCallback, useEffect, useRef, useState } from "react";
import {
  Mic,
  MicOff,
  PhoneOff,
  Send,
  Volume2,
  X,
  AlertCircle,
  Loader2,
  RefreshCw,
  ExternalLink,
} from "lucide-react";
import {
  base64Pcm16ToAudioBuffer,
  float32ToPcm16Base64,
} from "../lib/audioUtils";
import { VOICE_PRESETS, type AuditContext } from "../data/studioData";

interface VoiceConsultantModalProps {
  open: boolean;
  onClose: () => void;
  auditContext?: AuditContext | null;
  autoStart?: boolean;
}

type ConnectionState = "idle" | "connecting" | "connected" | "error";

interface TranscriptEntry {
  id: string;
  role: "user" | "strategist";
  text: string;
}

const STARTER_PROMPTS = [
  "Recommend the right plan for my local business",
  "Meta Ads vs Google Ads — which gives faster ROI?",
  "अपनी SEO और Reels सर्विसेज के बारे में हिंदी में बताइए",
  "How did you get 4.8x ROAS for your fashion client?",
];

function createCompatibleAudioContext(preferredSampleRate: number): AudioContext {
  try {
    return new AudioContext({ sampleRate: preferredSampleRate });
  } catch {
    return new AudioContext();
  }
}

async function requestMicrophoneStream(): Promise<MediaStream> {
  if (
    typeof navigator === "undefined" ||
    !navigator.mediaDevices ||
    typeof navigator.mediaDevices.getUserMedia !== "function"
  ) {
    throw new Error(
      "Microphone capture requires a secure (HTTPS) browser context with mediaDevices support."
    );
  }

  try {
    return await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
    });
  } catch (err) {
    if (
      err instanceof DOMException &&
      (err.name === "NotAllowedError" ||
        err.name === "PermissionDeniedError" ||
        err.name === "NotFoundError" ||
        err.name === "DevicesNotFoundError")
    ) {
      throw err;
    }
    return navigator.mediaDevices.getUserMedia({ audio: true });
  }
}

function describeMicError(err: unknown): string {
  const inIframe =
    typeof window !== "undefined" && window.self !== window.top;
  if (err instanceof DOMException) {
    switch (err.name) {
      case "NotAllowedError":
      case "PermissionDeniedError":
        return inIframe
          ? "Preview frame me microphone blocked hai (NotAllowedError). 'Open in New Tab' par click karke app ko direct browser tab me kholein, ya neeche message type karke live voice reply sunein."
          : "Microphone permission blocked hai (NotAllowedError). Browser address bar ke Lock/Site Settings icon se Microphone ko 'Allow' karein aur Retry Mic dabayein.";
      case "NotFoundError":
      case "DevicesNotFoundError":
        return "Koi microphone device nahi mila (NotFoundError). Mic connect karein ya neeche type karke live voice reply sunein.";
      case "NotReadableError":
      case "TrackStartError":
        return "Microphone kisi dusre app ya tab me busy hai. Us app ko band karke Retry Mic dabayein.";
      default:
        return `Microphone unavailable (${err.name}: ${err.message}). Aap neeche type karke bhi live voice reply sun sakte hain.`;
    }
  }
  return err instanceof Error
    ? err.message
    : "Microphone unavailable. Aap neeche type karke live voice reply sun sakte hain.";
}

export function VoiceConsultantModal({
  open,
  onClose,
  auditContext,
  autoStart = false,
}: VoiceConsultantModalProps) {
  const [connectionState, setConnectionState] =
    useState<ConnectionState>("idle");
  const [voiceName, setVoiceName] = useState<string>("Zephyr");
  const [languagePref, setLanguagePref] = useState<"auto" | "hindi" | "english">(
    "auto"
  );
  const [micActive, setMicActive] = useState(false);
  const [isAttachingMic, setIsAttachingMic] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isModelSpeaking, setIsModelSpeaking] = useState(false);
  const [micNotice, setMicNotice] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [transcripts, setTranscripts] = useState<TranscriptEntry[]>([]);
  const [textInput, setTextInput] = useState("");
  const [spectrumLevels, setSpectrumLevels] = useState<number[]>(
    Array.from({ length: 16 }, () => 0.15)
  );

  // Refs for WebSocket, Web Audio, and mutable state inside callbacks
  const wsRef = useRef<WebSocket | null>(null);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const inputAnalyserRef = useRef<AnalyserNode | null>(null);
  const outputAnalyserRef = useRef<AnalyserNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const isMutedRef = useRef<boolean>(false);
  const rafRef = useRef<number | null>(null);
  const transcriptContainerRef = useRef<HTMLDivElement | null>(null);
  const hasAutoStartedRef = useRef<boolean>(false);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    const el = transcriptContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [transcripts]);

  const stopAudioPlayback = useCallback(() => {
    for (const src of activeSourcesRef.current) {
      try {
        src.stop();
      } catch {
        // Already stopped
      }
    }
    activeSourcesRef.current.clear();
    nextStartTimeRef.current = 0;
    setIsModelSpeaking(false);
  }, []);

  const cleanupMicPipeline = useCallback(() => {
    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch {
        // Ignore
      }
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }

    if (sourceNodeRef.current) {
      try {
        sourceNodeRef.current.disconnect();
      } catch {
        // Ignore
      }
      sourceNodeRef.current = null;
    }

    if (mediaStreamRef.current) {
      for (const track of mediaStreamRef.current.getTracks()) {
        track.stop();
      }
      mediaStreamRef.current = null;
    }

    if (inputAudioCtxRef.current) {
      inputAudioCtxRef.current.close().catch(() => undefined);
      inputAudioCtxRef.current = null;
    }

    inputAnalyserRef.current = null;
    setMicActive(false);
  }, []);

  const cleanupSession = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    stopAudioPlayback();
    cleanupMicPipeline();

    if (outputAudioCtxRef.current) {
      outputAudioCtxRef.current.close().catch(() => undefined);
      outputAudioCtxRef.current = null;
    }

    outputAnalyserRef.current = null;

    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // Ignore
      }
      wsRef.current = null;
    }

    setSpectrumLevels(Array.from({ length: 16 }, () => 0.15));
  }, [cleanupMicPipeline, stopAudioPlayback]);

  useEffect(() => {
    if (!open) {
      cleanupSession();
      setConnectionState("idle");
      setIsMuted(false);
      setMicNotice(null);
      setErrorMessage(null);
    }
    return () => {
      cleanupSession();
    };
  }, [open, cleanupSession]);

  const appendTranscript = useCallback(
    (role: "user" | "strategist", chunk: string) => {
      if (!chunk) return;
      setTranscripts((prev) => {
        const last = prev[prev.length - 1];
        if (last && last.role === role) {
          const updated = [...prev];
          updated[updated.length - 1] = {
            ...last,
            text: last.text + chunk,
          };
          return updated;
        }
        return [
          ...prev,
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            role,
            text: chunk,
          },
        ];
      });
    },
    []
  );

  const startVisualizerLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    const dataArray = new Uint8Array(32);

    const tick = () => {
      const analyser =
        activeSourcesRef.current.size > 0
          ? outputAnalyserRef.current
          : inputAnalyserRef.current;

      if (analyser) {
        analyser.getByteFrequencyData(dataArray);
        const bars: number[] = [];
        for (let i = 0; i < 16; i++) {
          const val = dataArray[i] ?? 0;
          bars.push(Math.max(0.14, Math.min(1, val / 200)));
        }
        setSpectrumLevels(bars);
      } else {
        setSpectrumLevels(Array.from({ length: 16 }, () => 0.15));
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const attachMicrophone = useCallback(async (): Promise<boolean> => {
    cleanupMicPipeline();
    setMicNotice(null);
    setIsAttachingMic(true);

    try {
      // Use native sample rate for input AudioContext so createMediaStreamSource
      // never mismatches the hardware mic stream rate; float32ToPcm16Base64 downsamples to 16kHz.
      const inputCtx = new AudioContext();
      inputAudioCtxRef.current = inputCtx;
      if (inputCtx.state === "suspended") {
        inputCtx.resume().catch(() => undefined);
      }

      const stream = await requestMicrophoneStream();

      if (inputCtx.state === "suspended") {
        await Promise.race([
          inputCtx.resume().catch(() => undefined),
          new Promise<void>((r) => setTimeout(r, 250)),
        ]);
      }

      mediaStreamRef.current = stream;

      const source = inputCtx.createMediaStreamSource(stream);
      sourceNodeRef.current = source;

      const inputAnalyser = inputCtx.createAnalyser();
      inputAnalyser.fftSize = 64;
      inputAnalyserRef.current = inputAnalyser;

      const processor = inputCtx.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;

      source.connect(inputAnalyser);
      source.connect(processor);

      // Keep processor active without playing local mic echo
      const silentGain = inputCtx.createGain();
      silentGain.gain.value = 0.00001;
      processor.connect(silentGain);
      silentGain.connect(inputCtx.destination);

      processor.onaudioprocess = (event) => {
        if (
          isMutedRef.current ||
          !wsRef.current ||
          wsRef.current.readyState !== WebSocket.OPEN
        ) {
          return;
        }
        const inputData = event.inputBuffer.getChannelData(0);
        const base64Audio = float32ToPcm16Base64(inputData, inputCtx.sampleRate);
        wsRef.current.send(
          JSON.stringify({ type: "audio", data: base64Audio })
        );
      };

      setMicActive(true);
      return true;
    } catch (err) {
      cleanupMicPipeline();
      setMicNotice(describeMicError(err));
      return false;
    } finally {
      setIsAttachingMic(false);
    }
  }, [cleanupMicPipeline]);

  const startConversation = useCallback(
    async (initialTextPrompt?: string) => {
      cleanupSession();
      setErrorMessage(null);
      setMicNotice(null);
      setConnectionState("connecting");
      setIsMuted(false);
      isMutedRef.current = false;

      // Initialize output AudioContext before async calls so browser gesture stays valid
      const outputCtx = createCompatibleAudioContext(24000);
      outputAudioCtxRef.current = outputCtx;
      if (outputCtx.state === "suspended") {
        outputCtx.resume().catch(() => undefined);
      }

      const outputAnalyser = outputCtx.createAnalyser();
      outputAnalyser.fftSize = 64;
      outputAnalyser.connect(outputCtx.destination);
      outputAnalyserRef.current = outputAnalyser;

      // Attempt microphone attachment; if blocked/unavailable, continue in Voice Reply + Text mode
      await attachMicrophone();

      if (outputCtx.state === "suspended") {
        await Promise.race([
          outputCtx.resume().catch(() => undefined),
          new Promise<void>((r) => setTimeout(r, 250)),
        ]);
      }

      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      const wsUrl = `${protocol}//${window.location.host}/live?voice=${encodeURIComponent(
        voiceName
      )}&lang=${encodeURIComponent(languagePref)}`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        startVisualizerLoop();
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data as string) as {
            type?: string;
            data?: string;
            text?: string;
            message?: string;
          };

          if (msg.type === "ready") {
            setConnectionState("connected");
            if (initialTextPrompt && ws.readyState === WebSocket.OPEN) {
              appendTranscript("user", initialTextPrompt);
              ws.send(
                JSON.stringify({ type: "text", text: initialTextPrompt })
              );
            } else if (ws.readyState === WebSocket.OPEN) {
              ws.send(
                JSON.stringify({
                  type: "greet",
                  context: auditContext ?? undefined,
                })
              );
            }
          } else if (msg.type === "audio" && msg.data) {
            const ctx = outputAudioCtxRef.current;
            const outAnalyser = outputAnalyserRef.current;
            if (!ctx || !outAnalyser) return;

            if (ctx.state === "suspended") {
              void ctx.resume();
            }

            const audioBuffer = base64Pcm16ToAudioBuffer(ctx, msg.data, 24000);
            const bufferSource = ctx.createBufferSource();
            bufferSource.buffer = audioBuffer;
            bufferSource.connect(outAnalyser);

            const startTime = Math.max(
              ctx.currentTime,
              nextStartTimeRef.current
            );
            bufferSource.start(startTime);
            nextStartTimeRef.current = startTime + audioBuffer.duration;

            activeSourcesRef.current.add(bufferSource);
            setIsModelSpeaking(true);

            bufferSource.onended = () => {
              activeSourcesRef.current.delete(bufferSource);
              if (activeSourcesRef.current.size === 0) {
                setIsModelSpeaking(false);
              }
            };
          } else if (msg.type === "inputTranscript" && msg.text) {
            appendTranscript("user", msg.text);
          } else if (msg.type === "outputTranscript" && msg.text) {
            appendTranscript("strategist", msg.text);
          } else if (msg.type === "interrupted") {
            stopAudioPlayback();
          } else if (msg.type === "error") {
            setConnectionState("error");
            setErrorMessage(
              msg.message || "An error occurred in the live voice session."
            );
            cleanupSession();
          } else if (msg.type === "closed") {
            setConnectionState("idle");
            cleanupSession();
          }
        } catch {
          // Ignore invalid JSON frames
        }
      };

      ws.onerror = () => {
        setConnectionState("error");
        setErrorMessage(
          "Live Voice server unavailable. On static hosts (like GitHub Pages or Netlify), use WhatsApp Chat or the Free Growth Audit—or run the full Node server to enable real-time voice."
        );
        cleanupSession();
      };

      ws.onclose = () => {
        setConnectionState((prev) => (prev === "error" ? "error" : "idle"));
      };
    },
    [
      appendTranscript,
      attachMicrophone,
      auditContext,
      cleanupSession,
      languagePref,
      startVisualizerLoop,
      stopAudioPlayback,
      voiceName,
    ]
  );

  useEffect(() => {
    if (open && autoStart && !hasAutoStartedRef.current) {
      hasAutoStartedRef.current = true;
      void startConversation();
    } else if (!open) {
      hasAutoStartedRef.current = false;
    }
  }, [open, autoStart, startConversation]);

  const handleEndCall = () => {
    cleanupSession();
    setConnectionState("idle");
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = textInput.trim();
    if (!trimmed) return;

    if (outputAudioCtxRef.current?.state === "suspended") {
      void outputAudioCtxRef.current.resume();
    }

    if (
      wsRef.current &&
      wsRef.current.readyState === WebSocket.OPEN &&
      connectionState === "connected"
    ) {
      appendTranscript("user", trimmed);
      wsRef.current.send(JSON.stringify({ type: "text", text: trimmed }));
      setTextInput("");
    } else if (connectionState === "idle" || connectionState === "error") {
      setTextInput("");
      void startConversation(trimmed);
    }
  };

  const handleStarterClick = (prompt: string) => {
    if (outputAudioCtxRef.current?.state === "suspended") {
      void outputAudioCtxRef.current.resume();
    }

    if (
      wsRef.current &&
      wsRef.current.readyState === WebSocket.OPEN &&
      connectionState === "connected"
    ) {
      appendTranscript("user", prompt);
      wsRef.current.send(JSON.stringify({ type: "text", text: prompt }));
    } else {
      void startConversation(prompt);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-modal-title"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#111216] border border-zinc-700 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl my-6 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 flex items-center justify-center shrink-0">
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="voice-modal-title"
                className="font-heading text-base sm:text-lg font-bold text-white truncate"
              >
                Shivay Live Growth Strategist
              </h2>
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                {connectionState === "connected" ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"
                    />
                    {isModelSpeaking
                      ? "Strategist Speaking"
                      : !micActive
                        ? "Connected · Text + Voice Reply"
                        : isMuted
                          ? "Microphone Muted"
                          : "Live · Listening"}
                  </span>
                ) : connectionState === "connecting" ? (
                  <span className="text-amber-400 font-medium">
                    Connecting Live Audio...
                  </span>
                ) : (
                  <span>Real-Time Voice Conversation · EN / HI / Hinglish</span>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close voice advisor"
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Voice & Language Controls */}
        <div className="px-6 py-3 bg-[#09090B] border-b border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <label htmlFor="voice-select" className="text-zinc-400 font-medium">
              Voice:
            </label>
            <select
              id="voice-select"
              disabled={
                connectionState === "connected" ||
                connectionState === "connecting"
              }
              value={voiceName}
              onChange={(e) => setVoiceName(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-[#111216] border border-zinc-800 text-zinc-200 text-xs disabled:opacity-60 focus:outline-none focus:border-indigo-500"
            >
              {VOICE_PRESETS.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label} ({v.tone})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            {(
              [
                { id: "auto", label: "Auto (EN/HI)" },
                { id: "hindi", label: "Hindi" },
                { id: "english", label: "English" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={
                  connectionState === "connected" ||
                  connectionState === "connecting"
                }
                onClick={() => setLanguagePref(opt.id)}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors disabled:opacity-60 ${
                  languagePref === opt.id
                    ? "bg-indigo-600 text-white"
                    : "bg-[#111216] text-zinc-400 hover:text-white border border-zinc-800"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Waveform, Pinned Notices & Transcript Body */}
        <div className="p-4 sm:p-6 flex-1 min-h-0 flex flex-col gap-3">
          {/* Audio Visualizer Bar (Pinned) */}
          <div className="h-14 sm:h-16 shrink-0 rounded-xl bg-[#09090B] border border-zinc-800 px-6 flex items-center justify-center gap-2">
            {spectrumLevels.map((level, idx) => (
              <div
                key={idx}
                className={`w-1.5 h-10 rounded-full origin-center transition-transform duration-75 ${
                  connectionState === "connected"
                    ? isModelSpeaking
                      ? "bg-amber-400"
                      : !micActive || isMuted
                        ? "bg-zinc-700"
                        : "bg-indigo-400"
                    : "bg-zinc-800"
                }`}
                style={{ transform: `scaleY(${level})` }}
              />
            ))}
          </div>

          {micNotice && (
            <div
              role="status"
              className="shrink-0 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
            >
              <div className="flex items-start gap-2 flex-1">
                <AlertCircle
                  className="w-4 h-4 text-amber-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{micNotice}</span>
              </div>
              {connectionState === "connected" && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={isAttachingMic}
                    onClick={() => void attachMicrophone()}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-zinc-950 font-bold text-xs inline-flex items-center gap-1.5 transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Retry Mic</span>
                  </button>
                  {typeof window !== "undefined" &&
                    window.self !== window.top && (
                      <a
                        href={window.location.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-100 font-semibold text-xs inline-flex items-center gap-1.5 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Open in New Tab</span>
                      </a>
                    )}
                </div>
              )}
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="shrink-0 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs sm:text-sm flex items-start gap-2.5"
            >
              <AlertCircle
                className="w-4 h-4 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{errorMessage}</span>
            </div>
          )}

          {auditContext && (
            <div className="shrink-0 px-3.5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="text-zinc-200">
                <span className="font-semibold text-amber-400">
                  Audit Context:
                </span>{" "}
                {auditContext.brand} · {auditContext.goalLabel} (
                {auditContext.url})
              </div>
              <button
                type="button"
                onClick={() =>
                  handleStarterClick(
                    `Please review the growth plan for my brand "${auditContext.brand}" (${auditContext.url}). My primary goal is ${auditContext.goalLabel}.`
                  )
                }
                className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold transition-colors"
              >
                Discuss This Audit
              </button>
            </div>
          )}

          {/* Transcript History (Independently Scrollable) */}
          <div
            ref={transcriptContainerRef}
            className="space-y-3 flex-1 min-h-[110px] overflow-y-auto pr-1"
          >
            {transcripts.length === 0 ? (
              <div className="py-2 text-center space-y-3">
                <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
                  {connectionState === "connecting"
                    ? "Connecting to Shivay Live Strategist..."
                    : "Speak into your microphone or select a quick topic below to begin."}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handleStarterClick(prompt)}
                      className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-300 hover:text-white transition-colors text-left"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              transcripts.map((entry) => (
                <div
                  key={entry.id}
                  className={`flex flex-col ${
                    entry.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <span className="text-[11px] text-zinc-500 mb-1">
                    {entry.role === "user" ? "You" : "Growth Strategist"}
                  </span>
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-xl text-xs sm:text-sm leading-relaxed ${
                      entry.role === "user"
                        ? "bg-indigo-600/20 border border-indigo-500/30 text-zinc-100"
                        : "bg-[#09090B] border border-zinc-800 text-zinc-200"
                    }`}
                  >
                    {entry.text}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Call Controls & Text Input */}
        <div className="p-5 bg-[#09090B] border-t border-zinc-800 space-y-3">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {connectionState === "connected" ? (
              <>
                {micActive ? (
                  <button
                    type="button"
                    onClick={() => setIsMuted((prev) => !prev)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors inline-flex items-center gap-2 ${
                      isMuted
                        ? "bg-amber-500/15 border-amber-500/40 text-amber-300"
                        : "bg-[#111216] border-zinc-700 text-white hover:bg-zinc-800"
                    }`}
                  >
                    {isMuted ? (
                      <>
                        <MicOff className="w-4 h-4" aria-hidden="true" />
                        <span>Unmute Mic</span>
                      </>
                    ) : (
                      <>
                        <Mic
                          className="w-4 h-4 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>Mute Mic</span>
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isAttachingMic}
                    onClick={() => void attachMicrophone()}
                    className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border bg-[#111216] border-amber-500/50 text-amber-300 hover:bg-zinc-800 disabled:opacity-60 transition-colors inline-flex items-center gap-2"
                  >
                    {isAttachingMic ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Requesting Mic...</span>
                      </>
                    ) : (
                      <>
                        <Mic className="w-4 h-4" aria-hidden="true" />
                        <span>Enable Microphone</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleEndCall}
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-bold transition-colors inline-flex items-center gap-2"
                >
                  <PhoneOff className="w-4 h-4" aria-hidden="true" />
                  <span>End Conversation</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                disabled={connectionState === "connecting"}
                onClick={() => void startConversation()}
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-zinc-950 font-bold text-sm transition-colors inline-flex items-center gap-2"
              >
                {connectionState === "connecting" ? (
                  <>
                    <Loader2
                      className="w-4 h-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Connecting Microphone & Live Audio...</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" aria-hidden="true" />
                    <span>Start Voice Conversation</span>
                  </>
                )}
              </button>
            )}
          </div>

          <form onSubmit={handleSendText} className="flex items-center gap-2">
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder={
                connectionState === "connected"
                  ? micActive
                    ? "Type a message or speak into your mic..."
                    : "Type your message to hear a real-time voice reply..."
                  : "Or type a question to start the voice session..."
              }
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#111216] border border-zinc-800 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="px-3.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors inline-flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
