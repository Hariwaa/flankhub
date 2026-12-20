import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Globe2,
  MapPinned,
  Sparkles,
  X,
} from "lucide-react";
import "./StoryPages.css";

const stories = [
  {
    number: "01",
    title: "The Roseto effect",
    place: "Roseto, Pennsylvania",
    period: "A close-knit immigrant community",
    excerpt:
      "Why did doctors find so little heart disease among Roseto's younger residents? Was it diet, ancestry, or the strength of the community around them?",
    detail:
      "A team of experts, including Dr. Stewart Wolf, is trying to determine why the residents of a close-knit, Italian immigrant community in Roseto, Pennsylvania are so unique. What sets them apart? Is it their diet, their DNA, or perhaps the village where they came from? Why are they such outliers?",
  },
  {
    number: "02",
    title: "Learning to think in models",
    place: "United States",
    period: "The Depression and World War II",
    excerpt:
      "A boy discovers a way to think for himself, then finds the confidence to make an unlikely visit to the White House.",
    detail:
      "“Early on in my life I found a resource that made all the difference: I learned how to think. Some people think in words, some use numbers, and still others work with visual images. I do all of these, but I also think using models. A model is a simplified version of reality, like a street map that shows you how to travel from one part of a city to another. A trait that showed up at about this time was my tendency not to accept anything I was told until I had checked it for myself.” Why not have a fascinating peek into what life was like growing up during the Depression and World War II? The highlight of this boy’s high school years was when he was invited to the White House and greeted in the Oval Office by President Harry S. Truman. What was so remarkable about this experience is that it was all his doing. Early on, he had learned how to think for himself.",
  },
  {
    number: "03",
    title: "The Ik in the Kidepo region",
    place: "Uganda and South Sudan",
    period: "A mountain community in upheaval",
    excerpt:
      "Anthropologist Colin Turnbull records what happened to a people forced from the lands where they had lived.",
    detail:
      "“The food was uneatable because there was not any. The people were as unfriendly, uncharitable, inhospitable and generally mean as any people can be. For those positive qualities we value highly are no longer functional for the Ik, even more than in our own society. They could spell ruin… The land Cruiser carried me north to the waiting jackals.” The famed anthropologist Colin Turnbull documented the degradation and disintegration of the Ik. This was a mountain tribe that originally roamed the Kidepo region, a remote wilderness spanning northeastern Uganda and adjacent parts of South Sudan. Turnbull tells how they were ousted, forced to fend for themselves, and what led to their demise.",
  },
  {
    number: "04",
    title: "The day the war began",
    place: "Vyatka, Soviet Union",
    period: "June 1941",
    excerpt:
      "Vasiliy Krysov's graduation celebration ends with the news that war has begun. He will become a tank specialist.",
    detail:
      "On June 22, 1941, one day after Vasiliy Krysov graduated high school, he went out with friends to celebrate: “Excited about graduating, we – cheerful, buoyant, and carefree – danced until dawn, strolled along the high banks of the Vyatka River, and no one wanted to leave. We all sensed that this moment would never happen again.” Indeed, at noon the following day, a Sunday, the sirens would go off, confirming what everyone dreaded. The war had begun in Russia, with Vasiliy becoming a tank specialist.",
  },
  {
    number: "05",
    title: "Roberto Paredes's journey",
    place: "Honduras and Mexico",
    period: "A life along the migration route",
    excerpt:
      "A brief newspaper notice leaves most of Roberto's story untold. This account follows the difficult path that brought him there.",
    detail:
      "“Roberto’s murder doesn’t warrant much attention. This is not surprising in a place like Honduras, where homicide has become woven into the fabric of daily life. Still, a local newspaper in San Pedro Sula manages to give him three sentences, although it gets his first name wrong: José [sic] Roberto Paredes died Friday night at Mario Rivas Hospital. Family members reported that he had tried to travel mojado [illegally] to the United States but in Chiapas, Mexico, was stabbed during an assault and admitted to a hospital. After his discharge, he returned to Honduras and a few days later his condition worsened and he was brought to Rivas Hospital, where he died after several days.” Although the newspaper gets the basics of Roberto’s demise right, his story deserves to be more fully told. He was in Mexico illegally when he was assaulted and stabbed. After being discharged from a hospital, he returned to Honduras but later died of his wounds. At the time he was no longer a migrant heading north to the United States. He’d already given up on that fantasy. He was now living as a street urchin, barely scraping by as a guide to fellow Hondurans travelling along the Mexican train tracks, while making their way toward the American dream. What he was doing goes by many different names in English and Spanish: smuggler, coyote, pollero, pasador, etc.",
  },
];

function NavLink({ href, onNavigate, children, ...props }) {
  const handleClick = (event) => {
    if (
      !onNavigate ||
      href.startsWith("#") ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}

function PageMasthead({ active, onNavigate }) {
  return (
    <header className="story-masthead">
      <NavLink
        className="story-brand"
        href="/"
        onNavigate={onNavigate}
        aria-label="Flankhub map home"
      >
        <span className="story-brand-mark">
          <Globe2 size={22} />
        </span>
        <span className="story-brand-copy">
          <span className="story-brand-name">
            Flank<span>hub</span>
          </span>
          <span className="story-brand-tagline">
            100 CURATED GLOBAL DESTINATIONS
          </span>
        </span>
      </NavLink>
      <nav className="story-nav" aria-label="Main navigation">
        <NavLink
          className={active === "welcome" ? "active" : ""}
          href="/welcome"
          onNavigate={onNavigate}
          aria-current={active === "welcome" ? "page" : undefined}
        >
          Welcome
        </NavLink>
        <NavLink
          className={active === "about" ? "active" : ""}
          href="/about"
          onNavigate={onNavigate}
          aria-current={active === "about" ? "page" : undefined}
        >
          About us
        </NavLink>
        <NavLink
          className="story-nav-map"
          href="/"
          onNavigate={onNavigate}
        >
          Explore the map <ArrowRight size={14} />
        </NavLink>
      </nav>
    </header>
  );
}

function StoryReaderModal({ storyIndex, onClose, onSelectIndex }) {
  const story = stories[storyIndex];
  const hasPrev = storyIndex > 0;
  const hasNext = storyIndex < stories.length - 1;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft" && hasPrev) onSelectIndex(storyIndex - 1);
      if (event.key === "ArrowRight" && hasNext) onSelectIndex(storyIndex + 1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [storyIndex, hasPrev, hasNext, onClose, onSelectIndex]);

  if (!story) return null;

  return (
    <div
      className="story-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <article className="story-modal-sheet">
        <div className="story-modal-header">
          <div className="story-modal-meta">
            <span className="story-modal-number">STORY {story.number} / 0{stories.length}</span>
            <span className="story-coordinate-label">
              <MapPinned size={14} /> {story.place}
            </span>
          </div>
          <button
            type="button"
            className="story-modal-close"
            onClick={onClose}
            aria-label="Close story reader"
          >
            <X size={18} />
          </button>
        </div>

        <div className="story-modal-body">
          <p className="story-period">{story.period}</p>
          <h2 id="story-modal-title">{story.title}</h2>
          <p className="story-modal-excerpt">{story.excerpt}</p>
          <div className="story-modal-divider" />
          <p className="story-modal-detail">{story.detail}</p>
        </div>

        <div className="story-modal-footer">
          <button
            type="button"
            className="story-modal-nav-btn"
            disabled={!hasPrev}
            onClick={() => onSelectIndex(storyIndex - 1)}
          >
            <ArrowLeft size={15} /> Previous
          </button>
          <span className="story-modal-progress">
            {story.number} of 0{stories.length}
          </span>
          <button
            type="button"
            className="story-modal-nav-btn"
            disabled={!hasNext}
            onClick={() => onSelectIndex(storyIndex + 1)}
          >
            Next story <ArrowRight size={15} />
          </button>
        </div>
      </article>
    </div>
  );
}

function useParchmentReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.src = "/welcome-parchment.jpeg";

    const markReady = () => {
      if (active) setReady(true);
    };

    if (img.complete) {
      markReady();
      return () => {
        active = false;
      };
    }

    img.addEventListener("load", markReady);
    img.addEventListener("error", markReady);

    return () => {
      active = false;
      img.removeEventListener("load", markReady);
      img.removeEventListener("error", markReady);
    };
  }, []);

  return ready;
}

export function WelcomeLanding({ onNavigate }) {
  const [activeStoryIndex, setActiveStoryIndex] = useState(null);
  const bgReady = useParchmentReady();

  return (
    <main className={`story-site${bgReady ? " is-bg-ready" : ""}`}>
      <PageMasthead active="welcome" onNavigate={onNavigate} />
      <section className="bored-hero">
        <div className="hero-copy">
          <p className="story-eyebrow">
            <span /> A FLANKHUB STORY COLLECTION
          </p>
          <h1>
            If you’re bored,
            <br />
            it might be your <em>own fault.</em>
          </h1>
          <p className="hero-lede">
            The world is full of lives unlike our own. Step outside your time,
            place, and point of view through stories of struggle, resilience,
            and change.
          </p>
          <div className="hero-actions">
            <a className="story-primary-button" href="#stories">
              Meet the stories <ArrowRight size={17} />
            </a>
            <NavLink
              className="story-text-link"
              href="/about"
              onNavigate={onNavigate}
            >
              Why Flankhub <ArrowRight size={15} />
            </NavLink>
          </div>
          <div className="hero-coordinate">
            <MapPinned size={15} /> 5 STORIES · MANY POINTS OF VIEW
          </div>
        </div>
        <div className="hero-art-wrap">
          <div className="hero-map-orbit orbit-one" />
          <div className="hero-map-orbit orbit-two" />
          <span className="map-pin pin-one" aria-hidden="true">
            <MapPinned size={18} />
          </span>
          <span className="map-pin pin-two" aria-hidden="true">
            <MapPinned size={16} />
          </span>
          <img
            className="hero-art"
            src="/bored-welcome.jpeg"
            alt="Illustration of a person holding a phone and a remote while sitting in an armchair"
          />
          <span className="hero-art-caption">
            A moment to look beyond the screen
          </span>
        </div>
        <div className="hero-index">
          <span>FH / 001</span>
          <span>HUMAN STORIES, GLOBAL PERSPECTIVES</span>
        </div>
      </section>

      <section className="story-intro-band">
        <div className="intro-mark">
          <Compass size={22} />
        </div>
        <p>
          We live in an interconnected world, yet it’s easy to see life only
          from where we stand. These stories invite us to look again.
        </p>
        <span>SCROLL TO EXPLORE ↓</span>
      </section>

      <section className="stories-section" id="stories">
        <div className="section-heading">
          <div>
            <p className="story-eyebrow">A DIFFERENT WINDOW ON THE WORLD</p>
            <h2>
              Five lives. <em>Five perspectives.</em>
            </h2>
          </div>
          <p className="section-side-note">
            Each story opens a small window into another time, place, and set of
            circumstances.
          </p>
        </div>
        <div className="story-grid">
          {stories.map((story, index) => (
            <article
              className="launch-story-card launch-story-card-interactive"
              key={story.number}
              role="button"
              tabIndex={0}
              aria-label={`Read story ${story.number}: ${story.title}`}
              onClick={() => setActiveStoryIndex(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActiveStoryIndex(index);
                }
              }}
            >
              <div className="story-card-top">
                <span className="launch-story-number">{story.number}</span>
                <span className="story-coordinate-label">
                  <MapPinned size={14} /> {story.place}
                </span>
              </div>
              <p className="story-period">{story.period}</p>
              <h3>{story.title}</h3>
              <p className="story-excerpt">{story.excerpt}</p>
              <div className="story-card-open-btn" aria-hidden="true">
                <span className="story-card-open-label">
                  <BookOpen size={14} /> Read this account
                </span>
                <ArrowRight size={15} />
              </div>
            </article>
          ))}
          <NavLink
            className="launch-story-card launch-story-card-interactive launch-story-card-cta"
            href="/"
            onNavigate={onNavigate}
            aria-label="Explore the map — 100 destinations"
          >
            <div className="story-card-top">
              <span className="launch-story-number">06+</span>
              <span className="story-coordinate-label">
                <Globe2 size={14} /> 100 destinations
              </span>
            </div>
            <p className="story-period">Keep discovering</p>
            <h3>Spin the globe for more perspectives</h3>
            <p className="story-excerpt">
              Return to the interactive map to explore 100 curated places across
              every corner of the world.
            </p>
            <div className="story-card-open-btn story-card-open-link" aria-hidden="true">
              <span className="story-card-open-label">
                <Compass size={14} /> Explore the map
              </span>
              <ArrowRight size={15} />
            </div>
          </NavLink>
        </div>
        <div className="story-image-note">
          <img
            src="/bored-wealth-story.jpeg"
            alt="Parchment illustration comparing people and wealth at different scales"
            loading="lazy"
          />
          <div>
            <Sparkles size={18} />
            <p>
              Our circumstances shape the paths we can take. Looking at those
              differences can help us see how connected our histories really
              are.
            </p>
          </div>
        </div>
      </section>

      <section className="landing-end">
        <div>
          <p className="story-eyebrow">KEEP EXPLORING</p>
          <h2>Ready to find your place on the map?</h2>
          <p>
            Return to the globe and let a destination choose your next
            direction.
          </p>
        </div>
        <NavLink
          href="/"
          onNavigate={onNavigate}
          className="story-primary-button"
        >
          Go to the map <Globe2 size={17} />
        </NavLink>
      </section>
      <footer className="editorial-footer">
        <NavLink href="/" onNavigate={onNavigate}>
          FLANKHUB
        </NavLink>
        <span>Stories connect us across time and place.</span>
        <NavLink href="/about" onNavigate={onNavigate}>
          About us <ArrowRight size={13} />
        </NavLink>
      </footer>

      {activeStoryIndex !== null && (
        <StoryReaderModal
          storyIndex={activeStoryIndex}
          onClose={() => setActiveStoryIndex(null)}
          onSelectIndex={setActiveStoryIndex}
        />
      )}
    </main>
  );
}

export const BoredLanding = WelcomeLanding;

export function AboutPage({ onNavigate }) {
  const bgReady = useParchmentReady();

  return (
    <main className={`story-site about-site${bgReady ? " is-bg-ready" : ""}`}>
      <PageMasthead active="about" onNavigate={onNavigate} />
      <section className="about-hero">
        <p className="story-eyebrow">
          <span /> ABOUT FLANKHUB
        </p>
        <h1>
          A world of lives,
          <br />
          <em>connected through time.</em>
        </h1>
        <div className="about-layout">
          <div className="about-copy">
            <p className="about-lede">
              Please don’t regard this as some clever spiel trying to sell you
              another affiliate marketing program. Rather, this is an attempt to
              help us think of the world as a complex yet totally interconnected
              body with a shared historical past.
            </p>
            <p>
              The hundred data points discussed in these pages were chosen to
              help us think outside the box, to make us stop seeing things only
              along tribal lines.
            </p>
            <p>We hope you enjoy the ride.</p>
            <div className="about-actions">
              <NavLink
                href="/welcome"
                onNavigate={onNavigate}
                className="story-secondary-button"
              >
                <ArrowLeft size={15} /> Back to welcome
              </NavLink>
              <NavLink
                href="/"
                onNavigate={onNavigate}
                className="story-primary-button"
              >
                Return to the map <Globe2 size={16} />
              </NavLink>
            </div>
          </div>
          <figure className="about-figure">
            <img
              src="/bored-wealth-story.jpeg"
              alt="Illustrated human evolution and changing measures of wealth on aged parchment"
            />
            <figcaption>
              <MapPinned size={14} /> A shared past, seen from many places
            </figcaption>
          </figure>
        </div>
        <div className="about-route">
          <span>01 — STORIES</span>
          <span className="route-line" />
          <span>02 — PERSPECTIVES</span>
          <span className="route-line" />
          <span>03 — CONNECTION</span>
        </div>
      </section>
      <footer className="editorial-footer">
        <NavLink href="/welcome" onNavigate={onNavigate}>
          FLANKHUB / WELCOME
        </NavLink>
        <span>Stories connect us across time and place.</span>
        <NavLink href="/" onNavigate={onNavigate}>
          Return to map <ArrowRight size={13} />
        </NavLink>
      </footer>
    </main>
  );
}
