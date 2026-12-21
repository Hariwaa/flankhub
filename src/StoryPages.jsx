import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Globe2,
  MapPinned,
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
    detailParagraphs: [
      "“You know, I've been practicing medicine for seventeen years. I get patients from all over, and I rarely find anyone from Roseto under the age of sixty-five with a heart disease.”",
      "A team of experts, including Dr. Stewart Wolf, is trying to determine why the residents of a close-knit, Italian immigrant community in Roseto, Pennsylvania are so unique. What sets them apart? Is it their diet, their DNA, or perhaps the village where they came from? Why are they such outliers?",
    ],
  },
  {
    number: "02",
    title: "Learning to think in models",
    place: "United States",
    period: "The Depression and World War II",
    excerpt:
      "A boy discovers a way to think for himself, then finds the confidence to make an unlikely visit to the White House.",
    detailParagraphs: [
      "“Early on in my life I found a resource that made all the difference: I learned how to think. Some people think in words, some use numbers, and still others work with visual images. I do all of these, but I also think using models. A model is a simplified version of reality, like a street map that shows you how to travel from one part of a city to another. A trait that showed up at about this time was my tendency not to accept anything I was told until I had checked it for myself.”",
      "Why not have a fascinating peek into what life was like growing up during the Depression and World War II? The highlight of this boy’s high school years was when he was invited to the White House and greeted in the Oval Office by President Harry S. Truman. What was so remarkable about this experience is that it was all his doing. Early on, he had learned how to think for himself.",
    ],
  },
  {
    number: "03",
    title: "The Ik in the Kidepo region",
    place: "Uganda and South Sudan",
    period: "A mountain community in upheaval",
    excerpt:
      "Anthropologist Colin Turnbull records what happened to a people forced from the lands where they had lived.",
    detailParagraphs: [
      "“The food was uneatable because there was not any. The people were as unfriendly, uncharitable, inhospitable and generally mean as any people can be. For those positive qualities we value highly are no longer functional for the Ik, even more than in our own society. They could spell ruin… The land Cruiser carried me north to the waiting jackals.”",
      "The famed anthropologist Colin Turnbull documented the degradation and disintegration of the Ik. This was a mountain tribe that originally roamed the Kidepo region, a remote wilderness spanning northeastern Uganda and adjacent parts of South Sudan. Turnbull tells how they were ousted, forced to fend for themselves, and what led to their demise.",
    ],
  },
  {
    number: "04",
    title: "The day the war began",
    place: "Vyatka, Soviet Union",
    period: "June 1941",
    excerpt:
      "Vasiliy Krysov's graduation celebration ends with the news that war has begun. He will become a tank specialist.",
    detailParagraphs: [
      "On June 22, 1941, one day after Vasiliy Krysov graduated high school, he went out with friends to celebrate: “Excited about graduating, we – cheerful, buoyant, and carefree – danced until dawn, strolled along the high banks of the Vyatka River, and no one wanted to leave. We all sensed that this moment would never happen again.” Indeed, at noon the following day, a Sunday, the sirens would go off, confirming what everyone dreaded. The war had begun in Russia, with Vasiliy becoming a tank specialist.",
    ],
  },
  {
    number: "05",
    title: "Roberto Paredes's journey",
    place: "Honduras and Mexico",
    period: "A life along the migration route",
    excerpt:
      "A brief newspaper notice leaves most of Roberto's story untold. This account follows the difficult path that brought him there.",
    detailParagraphs: [
      "“Roberto’s murder doesn’t warrant much attention. This is not surprising in a place like Honduras, where homicide has become woven into the fabric of daily life. Still, a local newspaper in San Pedro Sula manages to give him three sentences, although it gets his first name wrong: José [sic] Roberto Paredes died Friday night at Mario Rivas Hospital. Family members reported that he had tried to travel mojado [illegally] to the United States but in Chiapas, Mexico, was stabbed during an assault and admitted to a hospital. After his discharge, he returned to Honduras and a few days later his condition worsened and he was brought to Rivas Hospital, where he died after several days.”",
      "Although the newspaper gets the basics of Roberto’s demise right, his story deserves to be more fully told. He was in Mexico illegally when he was assaulted and stabbed. After being discharged from a hospital, he returned to Honduras but later died of his wounds. At the time he was no longer a migrant heading north to the United States. He’d already given up on that fantasy. He was now living as a street urchin, barely scraping by as a guide to fellow Hondurans travelling along the Mexican train tracks, while making their way toward the American dream. What he was doing goes by many different names in English and Spanish: smuggler, coyote, pollero, pasador, etc.",
    ],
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
  const bgReady = useParchmentReady();

  return (
    <main className={`story-site${bgReady ? " is-bg-ready" : ""}`}>
      <PageMasthead active="welcome" onNavigate={onNavigate} />
      <section className="bored-hero">
        <div className="hero-art-wrap">
          <img
            className="hero-art"
            src="/bored-welcome.jpeg"
            alt="Illustration of a person holding a phone and a remote while sitting in an armchair"
          />
        </div>
        <div className="hero-copy">
          {/* <p className="story-eyebrow">
            <span /> A FLANKHUB STORY COLLECTION
          </p> */}
          <h1>
            <span>If you’re bored,</span>
            <span>it might be your <em>own fault.</em></span>
          </h1>
          <div className="hero-intro-copy">
            <p>
              If you’re bored, it might be your own fault. Do you ever regard
              yourself as one dimensional? Or two dimensional, with a remote in
              one hand and your phone in the other?
            </p>
            <p>
              Have you ever asked why everyone seems so zonked out and
              disconnected while living in an increasingly interconnected
              world? How did we get here in a world where there is instant
              access to all sorts of information from the past, present, and
              even the future?
            </p>
            <p>
              Why do we remain so attached to our own locality, time zone, and
              our particular station in life, the socio-economic system we were
              born into? Can people who live at opposite ends of the world, or
              even those who lived decades or centuries ago enrich us? Can they
              expand our horizons with stories about their struggles,
              resilience, and triumphs?
            </p>
            <p>
              Have you ever wondered how your luck might have changed had you
              been born into a completely different decade or century? How
              lucky or unlucky would it have been for you to be of a different
              ethnicity or race? Have you thought about what your every-day
              experiences might be like?
            </p>
            <p>
              The ability to explore how a random individual living decades or
              even centuries ago, in their own socio-economic environment, is
              actually possible. If our station in life is truly random, then
              you might have been one of the fascinating individuals described
              below. What you take from it is completely up to you.
            </p>
          </div>
          {/* <div className="hero-coordinate">
            <MapPinned size={15} /> 5 STORIES · MANY POINTS OF VIEW
          </div> */}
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
          <p className="story-eyebrow">A DIFFERENT WINDOW ON THE WORLD</p>
          {/* <h2>
            <span>Five lives.</span>{" "}
            <em>Five perspectives.</em>
          </h2> */}
        </div>
        <div className="story-text-list">
          {stories.map((story) => (
            <article className="story-text-entry" key={story.number}>
              <div className="story-text-index">
                <span>{story.number}</span>
                <span className="story-text-rule" />
              </div>
              <div className="story-text-content">
                <div className="story-text-meta">
                  <span>{story.period}</span>
                  <span><MapPinned size={14} /> {story.place}</span>
                </div>
                <h3>{story.title}</h3>
                {story.detailParagraphs.map((paragraph, index) => (
                  <p key={`${story.number}-${index}`}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-end">
        <div>
          <p className="story-eyebrow">KEEP EXPLORING</p>
          <h2>Spin it to explore hundred fascinating data points.</h2>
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
        <figure className="about-figure">
          <img
            src="/bored-wealth-story.jpeg"
            alt="Illustrated human evolution and changing measures of wealth on aged parchment"
          />
          <figcaption>
            <MapPinned size={14} />
            <span>It is not about how much<br />you make.</span>
          </figcaption>
        </figure>
        <p className="story-eyebrow">
          <span /> ABOUT FLANKHUB
        </p>
        {/* <h1>
          A world of lives,
          <br />
          <em>connected through time.</em>
        </h1> */}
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
