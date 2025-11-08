"use client";

import { useMemo, useState } from "react";

type MoodPreset = {
  id: string;
  title: string;
  accent: string;
  energy: string;
  soundtrack: string;
  gradient: string;
};

const moodPresets: MoodPreset[] = [
  {
    id: "euphoric",
    title: "Euphoric Anthem",
    accent: "from-[#7b5cff] via-[#00f0ff] to-[#ffd1ff]",
    energy: "Fast cut pacing with shimmering transitions and rising synths.",
    soundtrack: "Hyperpop + orchestral swell at 0:04",
    gradient:
      "bg-gradient-to-br from-[#3721ff]/60 via-[#ab2dff]/40 to-[#00c6ff]/30",
  },
  {
    id: "cinematic",
    title: "Cinematic Awe",
    accent: "from-[#0b84ff] via-[#5dfcff] to-[#c2ffd4]",
    energy: "Slow aerial wraps with gliding motion and ambient pulses.",
    soundtrack: "Cinematic pulse + analog plucks",
    gradient:
      "bg-gradient-to-br from-[#0b84ff]/60 via-[#5dfcff]/35 to-[#c2ffd4]/25",
  },
  {
    id: "nocturnal",
    title: "Nocturnal Pulse",
    accent: "from-[#ff6ac1] via-[#5c32ff] to-[#0b002a]",
    energy: "Moody neon cuts with luma fades and sweeping camera rolls.",
    soundtrack: "Darkwave + vocal chop hook",
    gradient:
      "bg-gradient-to-br from-[#ff6ac1]/55 via-[#5c32ff]/50 to-[#0b002a]/60",
  },
];

const locationOptions = [
  "New York → Tokyo → Dubai skylines",
  "Amazon rainforest canopy",
  "Nordic aurora over ice fields",
  "Sahara dunes meeting the ocean",
  "African cities bursting with color",
  "Global classrooms with emerging tech",
];

const hookOptions = [
  "If AI composed the soundtrack of Earth, how would it sound?",
  "60 seconds to feel every corner of our planet.",
  "From sunrise to stardust: the world remixed by AI.",
  "Can one beat capture every heartbeat on Earth?",
  "The world just dropped its newest AI-powered anthem.",
];

const callToAction = [
  "Comment your city so AI can remix it.",
  "Tag a traveler who needs this on their feed.",
  "Save for your next AI-powered edit.",
  "Duet this with your skyline tonight.",
];

const transitions = [
  "Lens-burst smash cut",
  "Cloud-sweep match dissolve",
  "Neon light-trail whip",
  "Geo-grid digital wipe",
  "AI particle morph",
];

const shotsBlueprint = [
  {
    label: "Hook (0-3s)",
    beat: "Headline typography + globe macro spin",
  },
  {
    label: "Momentum (3-7s)",
    beat: "City flyover snap-cuts to beat accents",
  },
  {
    label: "Human pulse (7-12s)",
    beat: "Faces + motion synced to vocal chops",
  },
  {
    label: "Reveal (12-18s)",
    beat: "Satellite-to-street transition with AI overlays",
  },
  {
    label: "Payoff (18-24s)",
    beat: "Crowd crescendo + text CTA flash",
  },
];

const formatSeconds = (value: number) => `${value.toFixed(1)}s`;

export default function Home() {
  const [mood, setMood] = useState<MoodPreset>(moodPresets[0]);
  const [location, setLocation] = useState(locationOptions[0]);
  const [hook, setHook] = useState(hookOptions[0]);
  const [cta, setCta] = useState(callToAction[0]);

  const transition = useMemo(() => {
    const index = locationOptions.indexOf(location) % transitions.length;
    return transitions[index];
  }, [location]);

  const storyboard = useMemo(() => {
    const segments = [
      {
        title: "Hook",
        duration: 2.8,
        description: `${hook} layered over a 1-second orbital zoom of ${location.split("→")[0] ?? location}.`,
      },
      {
        title: "Momentum",
        duration: 3.4,
        description: `Beat-synced montage shifting across ${location.toLowerCase()} with ${transition.toLowerCase()} every bar.`,
      },
      {
        title: "Human Pulse",
        duration: 4.6,
        description: `Portrait shots with AI UI overlays reacting to music, emphasizing eyes and motion.`,
      },
      {
        title: "Reveal",
        duration: 5.0,
        description: `AI-generated globe wireframe morphs into real aerial footage, color graded in ${mood.title} tones.`,
      },
      {
        title: "Payoff",
        duration: 4.2,
        description: `Overlay copy “Cover the World” + ${cta.toLowerCase()} while the soundtrack blooms.`,
      },
    ];

    const total = segments.reduce((acc, item) => acc + item.duration, 0);
    return { total, segments };
  }, [hook, location, transition, mood.title, cta]);

  const caption = useMemo(() => {
    return [
      hook.replace("?", " 🌍?"),
      "AI + human footage, graded in DaVinci, textured with Midjourney matte overlays.",
      `Soundtrack: ${mood.soundtrack}.`,
      `Transitions: ${transition} every downbeat.`,
      `CTA: ${cta}`,
    ].join("\n");
  }, [hook, mood.soundtrack, transition, cta]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent_55%)]" />
      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-20 sm:px-10 lg:px-14">
        <section className="grid items-center gap-12 lg:grid-cols-[1.15fr,0.85fr] lg:gap-16">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1 text-sm text-white/80 ring-1 ring-white/10 backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#7b5cff]" />
              instagram reel blueprint
            </span>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              AI “Cover The World” short video engineered for viral Reels.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-white/70 lg:text-xl">
              Remix cinematic world footage with AI overlays, a pulsating score,
              and engineered pacing that hits the Instagram 0:24 sweet spot. Tune
              the mood, locations, voice, and CTA—then export directly to your
              edit timeline.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {["24s run time", "9:16 framing", "Beat-synced transitions"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/15 bg-white/5 px-4 py-1 text-sm text-white/70 backdrop-blur"
                  >
                    {chip}
                  </span>
                ),
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                className="rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-[#050014] shadow-[0_8px_32px_rgba(123,92,255,0.3)] transition hover:bg-white"
                onClick={() => {
                  setMood(moodPresets[(moodPresets.indexOf(mood) + 1) % moodPresets.length]);
                }}
              >
                Randomize vibe
              </button>
              <button
                type="button"
                className="rounded-full bg-white/0 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/10"
                onClick={() => {
                  setLocation(
                    locationOptions[(locationOptions.indexOf(location) + 1) % locationOptions.length],
                  );
                }}
              >
                Shuffle locations
              </button>
            </div>
          </div>

          <div className="relative isolate flex justify-center lg:justify-end">
            <div className="relative w-[320px] max-w-full overflow-hidden rounded-[40px] border border-white/10 bg-black/60 shadow-[0_30px_80px_rgba(0,0,0,0.5)] backdrop-blur xl:w-[360px]">
              <div className="absolute inset-x-10 top-4 z-10 h-1.5 rounded-full bg-white/40" />
              <div className={`absolute inset-0 ${mood.gradient}`} />
              <video
                className="relative z-10 w-full origin-top scale-[1.01] rounded-[40px]"
                src="https://cdn.coverr.co/videos/coverr-earth-view-5210/1080p.mp4"
                autoPlay
                loop
                muted
                playsInline
                poster="https://images.unsplash.com/photo-1521292270410-a8c07c76d097?auto=format&fit=crop&w=600&q=80"
              />
              <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black via-black/60 to-transparent p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                  AI pacing preview
                </p>
                <p className="mt-2 text-base font-semibold text-white">
                  {mood.title}
                </p>
                <p className="text-sm text-white/70">{mood.energy}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-8 rounded-3xl border border-white/10 bg-black/40 p-8 backdrop-blur md:gap-10 md:p-10 lg:grid-cols-[1.15fr,0.9fr]">
          <div className="space-y-8">
            <header className="space-y-2">
              <h2 className="text-2xl font-semibold text-white">Direct the storyline</h2>
              <p className="max-w-xl text-white/60">
                Pick the energy, the destinations, and the hook. The blueprint adapts
                pacing, color, and motion to match your Instagram Reel strategy.
              </p>
            </header>

            <div className="grid gap-6">
              <div>
                <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-white/50">
                  Mood
                </h3>
                <div className="mt-3 flex flex-wrap gap-3">
                  {moodPresets.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setMood(preset)}
                      className={`relative overflow-hidden rounded-2xl border px-5 py-4 text-left transition ${
                        preset.id === mood.id
                          ? "border-white/30 bg-white/10"
                          : "border-white/10 bg-white/0 hover:border-white/20 hover:bg-white/5"
                      }`}
                    >
                      <span className="block text-sm font-semibold text-white">
                        {preset.title}
                      </span>
                      <span className="mt-1 block text-xs text-white/60">
                        {preset.energy}
                      </span>
                      <span className="mt-2 inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-white/50">
                        {preset.soundtrack}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/45 p-5">
                  <label className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                    Locations sweep
                  </label>
                  <select
                    className="mt-3 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-white/40 focus:bg-black/60"
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                  >
                    {locationOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <p className="mt-3 text-xs text-white/60">
                    Each beat focuses on a different region. Keep shots aligned to sunrise → nightfall for natural rhythm.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 p-5">
                  <label className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                    Opening hook
                  </label>
                  <select
                    className="mt-3 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-white/40 focus:bg-black/60"
                    value={hook}
                    onChange={(event) => setHook(event.target.value)}
                  >
                    {hookOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <p className="mt-3 text-xs text-white/60">
                    Record a whisper-track, then duplicate at +12 semitones for the AI shimmer texture.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 p-5">
                  <label className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                    Call to action
                  </label>
                  <select
                    className="mt-3 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-white/40 focus:bg-black/60"
                    value={cta}
                    onChange={(event) => setCta(event.target.value)}
                  >
                    {callToAction.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <p className="mt-3 text-xs text-white/60">
                    Flash the CTA text twice at 18f intervals so the algorithm registers engagement intent.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 p-5">
                  <label className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                    Signature transition
                  </label>
                  <div className="mt-3 rounded-2xl bg-black/40 p-4 text-sm text-white/80 ring-1 ring-white/10">
                    {transition}
                  </div>
                  <p className="mt-3 text-xs text-white/60">
                    Render in After Effects with directional blur at 340px and add AI-generated particle trails.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-black/45 p-6">
            <div>
              <h3 className="text-sm font-medium uppercase tracking-[0.3em] text-white/50">
                Reel pacing
              </h3>
              <p className="mt-2 text-3xl font-semibold text-white">
                {formatSeconds(storyboard.total)}
              </p>
              <p className="text-sm text-white/60">
                Target window: 23.5s – 24.5s for optimal retention.
              </p>
            </div>
            <div className="grid gap-4">
              {storyboard.segments.map((segment) => (
                <div
                  key={segment.title}
                  className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-4"
                >
                  <span className="text-xs uppercase tracking-[0.25em] text-white/40">
                    {segment.title}
                  </span>
                  <p className="mt-1 text-lg font-semibold text-white">
                    {formatSeconds(segment.duration)}
                  </p>
                  <p className="text-sm text-white/60">{segment.description}</p>
                  <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white/5 via-transparent to-transparent" />
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/70">
              Tip: Arrange beats on a 12-frame grid. Add motion blur at 180° shutter for buttery transitions.
            </div>
          </aside>
        </section>

        <section className="grid gap-10 rounded-3xl border border-white/10 bg-black/35 p-8 backdrop-blur md:p-10">
          <header className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">Shot sheet</h2>
              <p className="text-white/60">
                Keep each clip under 3 seconds, record 120fps if possible, and add AI matte overlays only after locking edits.
              </p>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.35em] text-white/50">
              9 × 16 aspect
            </span>
          </header>
          <div className="grid gap-4 lg:grid-cols-5">
            {shotsBlueprint.map((shot, index) => (
              <div
                key={shot.label}
                className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-black/45 p-4"
              >
                <span className="text-xs uppercase tracking-[0.4em] text-white/40">
                  Beat {index + 1}
                </span>
                <h3 className="text-base font-semibold text-white">{shot.label}</h3>
                <p className="text-sm text-white/60">{shot.beat}</p>
                <div className="mt-auto rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/60">
                  Duration: {formatSeconds(storyboard.segments[index]?.duration ?? 4.0)}
                </div>
              </div>
            ))}
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-black/45 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-white/45">
                AI overlay kit
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li>• Use Runway to generate geo-wireframes that align with drone footage.</li>
                <li>• Blend Midjourney matte-paint textures at 35% overlay blend mode.</li>
                <li>• Add animated lyric captions with Opus Clip to reinforce the beat.</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/45 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-white/45">
                Audio stack
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li>• Base stem from Suno (key: {mood.id === "cinematic" ? "F minor" : "A minor"}).</li>
                <li>• Layer AI vocal chops processed with CrispEQ + OTT 20% mix.</li>
                <li>• Add sub drop at 0:18 to match CTA flash for hype.</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/45 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-white/45">
                Delivery checklist
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li>• Export 1080×1920, 25Mbps, H.264 high profile.</li>
                <li>• Upload with cover frame at beat 3.4s for peak color.</li>
                <li>• Schedule via Meta Creator Studio at 6PM local.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="grid gap-8 rounded-3xl border border-white/10 bg-black/30 p-8 backdrop-blur md:grid-cols-2 md:p-12">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">Caption template</h2>
            <p className="text-white/60">
              Copy, tweak, and paste. Keep line breaks intact so the CTA sits above the fold.
            </p>
            <pre className="overflow-x-auto whitespace-pre-wrap rounded-3xl border border-white/10 bg-black/60 p-6 text-sm text-white/80">
              {caption}
            </pre>
          </div>
          <div className="flex flex-col justify-between gap-6">
            <div className="rounded-3xl border border-white/10 bg-black/45 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-white/45">
                Posting rhythm
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li>• Post on Monday, reply to every comment within 20 minutes.</li>
                <li>• Pin a remix challenge comment with trending hashtag stack.</li>
                <li>• Boost with $20 Spark Ads after organic reach plateaus.</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/45 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-white/45">
                Export hand-off
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li>• Deliver drive folder: `Footage/`, `AI_Overlays/`, `Audio/Stem/`.</li>
                <li>• Include .cube LUT matching {mood.title.toLowerCase()} palette.</li>
                <li>• Share Notion board with shot log + performance metrics.</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
