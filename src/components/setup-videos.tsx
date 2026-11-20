import { setupVideoKeys, setupVideos } from "@/lib/content";
import { t, type Locale } from "@/lib/i18n";
import { Section } from "./section";

/**
 * The two setup reels, straight after "How it works".
 *
 * Step 02 there says "connect WhatsApp" in one line; this is the same
 * step shown end to end, once per way of doing it. People here ask
 * "kaise jurega?" before they sign up, and a video answers that better
 * than more copy.
 *
 * `preload="none"` with a poster: nothing is downloaded until someone
 * presses play, so two 5 MB files cost the page nothing. The poster is
 * the same cover the reels carry on Instagram/TikTok.
 */
export function SetupVideos({ locale }: { locale: Locale }) {
  const c = t(locale).videos;
  return (
    <Section id="videos" eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
      <ul className="mx-auto grid max-w-3xl gap-12 sm:grid-cols-2 sm:gap-10">
        {setupVideoKeys.map((key) => {
          const v = setupVideos[key];
          const item = c.items[key];
          return (
            <li key={key} className="flex flex-col items-center text-center">
              <video
                className="aspect-[9/16] w-full max-w-[300px] rounded-3xl border border-line bg-surface object-cover shadow-2xl shadow-black/30"
                src={v.src}
                poster={v.poster}
                controls
                preload="none"
                playsInline
                aria-label={item.title}
              />
              <h3 className="mt-6 font-display text-lg font-semibold">
                {item.title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-muted">
                {item.body}
              </p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
