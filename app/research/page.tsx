"use client";

// ESMSCCG / app / research / page.tsx
// This file contains the overview, topic views, movie player, arrows and scoped styles.
// Only the original media in public/photos/research is used.
import Image from "next/image";
import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

function readHash() {
  return window.location.hash.slice(1);
}

function subscribeToLocation(update: () => void) {
  // Native fragment links work with GitHub Pages, refresh, bookmarks and Back.
  window.addEventListener("hashchange", update);
  window.addEventListener("popstate", update);
  window.addEventListener("pageshow", update);
  // The shared menu uses the Next router, which can change history without a hashchange.
  const nav = (window as Window & { navigation?: EventTarget }).navigation;
  nav?.addEventListener("currententrychange", update);
  return () => {
    window.removeEventListener("hashchange", update);
    window.removeEventListener("popstate", update);
    window.removeEventListener("pageshow", update);
    nav?.removeEventListener("currententrychange", update);
  };
}

export default function ResearchPage() {
  const anchor = useSyncExternalStore(subscribeToLocation, readHash, () => "");
  const topic = topics.find((t) => t.slug === anchor);
  const previousTopic = useRef<number | null>(null);

  useLayoutEffect(() => {
    // The shared layout uses a 1200px viewport. Keep this override local to Research.
    const meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
    const before = meta?.content;
    if (meta) meta.content = "width=device-width, initial-scale=1";
    return () => {
      if (meta && before !== undefined && meta.content === "width=device-width, initial-scale=1") {
        meta.content = before;
      }
    };
  }, []);

  useLayoutEffect(() => {
    // Let Next finish applying the shared head before setting the active topic title.
    const oldTitle = document.title;
    const title = (topic?.title ?? heading) + " | PMLab";
    const updateTitle = requestAnimationFrame(() => {
      document.title = title;
    });
    const from = previousTopic.current;
    previousTopic.current = topic?.id ?? null;
    if (topic) {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById(topic.slug)?.focus({ preventScroll: true });
    } else if (from !== null && anchor === "topics") {
      // The grid only exists after switching back from a topic.
      document.getElementById("topics")?.scrollIntoView({ block: "start", behavior: "instant" });
      document.querySelector<HTMLElement>(".linktopic.theme" + from)?.focus({ preventScroll: true });
    } else if (from !== null && !anchor) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    return () => {
      cancelAnimationFrame(updateTitle);
      if (document.title === title) document.title = oldTitle;
    };
  }, [anchor, topic]);

  return (
    <div className="pml-research">
      <style>{researchCSS}</style>
      {topic ? <TopicView key={topic.id} topic={topic} /> : <Overview />}
      <ResearchFooter />
    </div>
  );
}

// 1. Text, links and playback order
// The static and public assets are served from the repository subdirectory.
const media = "/ESMSCCG/photos/research";

const heading = "Research Interests";
const introduction =
  "We investigate molecular phenomena across multiple length and time scales using integrated computational approaches spanning excited-state quantum chemistry, computational photochemistry, classical molecular dynamics, hybrid QM/MM methodologies, and ab-initio force field development. Our research focuses on understanding excited-state nonadiabatic dynamics, biomolecular interactions and stability, photochemical processes in complex protein environments, and development of nonconventional force fields for spectroscopy and biomolecular interactions.";

const software = {
  MCTDH: "https://www.pci.uni-heidelberg.de/tc/usr/mctdh/doc/mctdh/gen.html",
  BAGEL: "https://nubakery.org/",
  ORCA: "https://www.faccts.de/orca/",
  Jmol: "https://jmol.sourceforge.net/",
  Avogadro: "https://avogadro.cc/index.html",
  "Gaussian 09": "https://gaussian.com/glossary/g09/",
  "Gaussian 16": "https://gaussian.com/gaussian16/",
  "GaussView 6": "https://gaussian.com/gaussview6/",
  "Molpro 2025": "https://www.molpro.net/",
  Chemcraft: "https://www.chemcraftprog.com/",
  "UCSF Chimera": "https://www.rbvi.ucsf.edu/chimera/",
  PyMOL: "https://www.pymol.org/",
  VMD: "https://www.ks.uiuc.edu/Research/vmd/",
  AlphaFold: "https://alphafoldserver.com/welcome",
  SwissDock: "https://www.swissdock.ch/",
  AutoDock: "https://autodock.scripps.edu",
  AutoDockFR: "https://ccsb.scripps.edu/agfr/documentation/",
  CGenFF: "https://cgenff.com/",
  "CHARMM-GUI": "https://www.charmm-gui.org/",
  "CHARMM": "https://academiccharmm.org/",
  GROMACS: "https://www.gromacs.org/",
  Schrödinger: "https://www.schrodinger.com/platform/",
} as const;
type Frame = {
  file: string;
  number: string;
  caption: string;
  description: string;
};
type Topic = {
  id: number;
  slug: string;
  title: string;
  copy: string;
  tools: (keyof typeof software)[];
  frames: Frame[];
};
const topics: Topic[] = [
  {
    id: 1,
    slug: "topic_1_quantum_chemistry",
    title: "Ground & Excited State Quantum Chemistry",
    copy: "We investigate photo-induced molecular processes using excited-state quantum chemistry and computational photochemistry, particularly focusing on vibronic coupling, nonadiabatic dynamics, and spin–orbit interactions in organic chromophores and transition metal complexes.",
    tools: [
      "MCTDH",
      "BAGEL",
      "ORCA",
      "Jmol",
      "Avogadro",
      "Gaussian 09",
      "Gaussian 16",
      "GaussView 6",
      "Molpro 2025",
      "Chemcraft",
    ],
    frames: [
      {
        file: "1.png",
        number: "01",
        caption: "Ground-state indole",
        description: "Indole starts in its electronic ground state (S₀).",
      },
      {
        file: "1_2.mp4",
        number: "02",
        caption: "Light absorption",
        description: "Indole absorbs a photon (hν).",
      },
      {
        file: "2_3.mp4",
        number: "03",
        caption: "Vibrational relaxation",
        description: "The wave packet relaxes towards the minimum of the S₁ potential energy surface.",
      },
      {
        file: "3_4a.mp4",
        number: "04a",
        caption: "Fluorescence",
        description: "Light is emitted as the molecule returns from S₁ to S₀.",
      },
      {
        file: "3_4b.mp4",
        number: "04b",
        caption: "Phosphorescence",
        description:
          "Intersystem crossing takes the molecule from S₁ to T₁. The transition from T₁ to S₀ emits light.",
      },
      {
        file: "3_4c.mp4",
        number: "04c",
        caption: "Photodissociation",
        description: "Motion along the dissociative surface breaks the N–H bond.",
      },
    ],
  },
  {
    id: 2,
    slug: "topic_2_molecular_dynamics",
    title: "Classical Molecular Dynamics Simulations of Biomolecules",
    copy: "We employ atomistic classical molecular dynamics simulations and free energy anslysis to investigate the conformational dynamics, molecular recognition, biomolecular interactions and stability, allosteric regulations of biomolecular systems, with particular emphasis on protein–ligand and protein–DNA interactions in solvent and membrane environments.",
    tools: [
      "UCSF Chimera",
      "PyMOL",
      "VMD",
      "Avogadro",
      "AlphaFold",
      "SwissDock",
      "AutoDock",
      "AutoDockFR",
      "CGenFF",
      "CHARMM-GUI",
      "GROMACS",
      "Schrödinger",
    ],
    frames: [
      {
        file: "1.png",
        number: "01",
        caption: "5-HT₄ receptor and serotonin",
        description: "Serotonin is enlarged here so its structure is easier to see.",
      },
      {
        file: "1_2.mp4",
        number: "02",
        caption: "Serotonin binding",
        description: "A schematic view of serotonin entering the receptor’s binding pocket.",
      },
      {
        file: "2_5.mp4",
        number: "03",
        caption: "Membrane and solvation",
        description: "The receptor sits in a POPC bilayer surrounded by water and ions.",
      },
      {
        file: "5_6.mp4",
        number: "04",
        caption: "Molecular dynamics",
        description: "The trajectory shows changes in the receptor and the surrounding membrane.",
      },
      {
        file: "6_7.mp4",
        number: "05",
        caption: "Trajectory analysis",
        description:
          "Backbone and ligand RMSD over 500 ns, Cα RMSF by residue and hydrogen-bond participation.",
      },
    ],
  },
  {
    id: 3,
    slug: "topic_3_qm_mm",
    title: "Hybrid QM/MM Calculations",
    copy: "We apply hybrid quantum mechanical/ molecular mechanical approaches to probe ground and excited-state reactivity and photochemical processes in protein environments by combining quantum mechanical treatment of reactive chromophore regions with atomistic molecular mechanics descriptions of the surrounding biomolecular system. Our work mainly focuses on environment-dependent electronic structure, charge transfer, and photodynamics in complex biological systems.",
    tools: ["ORCA", "Gaussian 16", "GROMACS", "VMD", "PyMOL"],
    frames: [
      {
        file: "1.png",
        number: "01",
        caption: "Trans-azobenzene in RNA",
        description: "The gold-coloured chromophore sits between the bases of the RNA duplex.",
      },
      {
        file: "1_2.mp4",
        number: "02",
        caption: "QM/MM partitioning",
        description: "Azobenzene is the QM region. The surrounding RNA is the MM region.",
      },
      {
        file: "2_3.mp4",
        number: "03",
        caption: "π–π stacking with RNA bases",
        description:
          "The purple dashes mark π–π stacking. The cyan highlight marks the N=N bond of azobenzene.",
      },
      {
        file: "3_4.mp4",
        number: "04",
        caption: "Photoexcitation",
        description: "Azobenzene absorbs a photon of violet light.",
      },
      {
        file: "4_5.mp4",
        number: "05",
        caption: "Trans-to-cis isomerization",
        description: "Azobenzene switches from the trans to the cis configuration inside RNA.",
      },
      {
        file: "5_6.mp4",
        number: "06",
        caption: "Cis-to-trans photoswitching",
        description: "Blue light switches azobenzene back to the trans configuration.",
      },
    ],
  },
  {
    id: 4,
    slug: "topic_4_force_fields",
    title: "Non-conventional Forcefield Developments",
    copy: "We develop ab-initio based non-conventional force fields to model spectroscopic probe and biomolecular interactions. Especially we focus on parameterization of bonded and nonbonded interactions between spectroscopic probe and solvent/protein environment as well as active site of metalloprotein. The procedure follows four steps:\n\n(i) Parameterization via quantum chemical calculations\n(ii) Implementation and integration into the targeted systems\n(iii) Validation of the accuracy of force field parameters\n(iv) Checking transferability of the force fields for various systems.",
    tools: ["Gaussian 16", "ORCA", "CGenFF", "CHARMM-GUI", "CHARMM", "GROMACS", "VMD"],
    frames: [
      {
        file: "1.png",
        number: "01",
        caption: "Benzonitrile",
        description: "The nitrile group contains a C≡N triple bond.",
      },
      {
        file: "1_2.mp4",
        number: "02",
        caption: "Electrostatic potential",
        description:
          "The colour map shows how the electrostatic potential varies across the molecular surface.",
      },
      {
        file: "2_3a.mp4",
        number: "03a",
        caption: "Bonded interactions",
        description: "The Morse potential relates energy (kcal/mol) to C≡N bond length (Å).",
      },
      {
        file: "2_3b.mp4",
        number: "03b",
        caption: "Nonbonded interactions",
        description:
          "Interaction energy (kcal/mol) is plotted against the distance between the nitrile nitrogen and water oxygen. The points are GFN2-xTB energies and the line is the fit.",
      },
      {
        file: "4.png",
        number: "04",
        caption: "Force field parameters",
        description:
          "The bonded terms describe C≡N stretching and angle bending. The nonbonded terms describe electrostatic and van der Waals interactions.",
      },
      {
        file: "5.png",
        number: "05",
        caption: "Spectral validation",
        description:
          "The C≡N stretching spectra of benzonitrile in water compare normalized intensity with wavenumber.",
      },
      {
        file: "5_6.mp4",
        number: "06",
        caption: "Force field transferability",
        description:
          "The same probe is shown first in water and then in the binding pocket of T4 lysozyme (L99A).",
      },
    ],
  },
];

// 2. Overview and individual topic views
function Arrow() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function Overview() {
  return (
    <main>
      <section className="intro">
        <h1>{heading}</h1>
        <p>{introduction}</p>
        <a className="scrolldown" href="#topics">
          Scroll to Explore
          <Arrow />
        </a>
      </section>
      <section id="topics" aria-label={heading}>
        <div className="mosaic">
          <Image
            className="coverart"
            src={media + "/top1.webp"}
            alt="Multiscale Molecular Simulations"
            width={2560}
            height={2560}
            loading="eager"
          />
          {topics.map(({ id, slug, title }) => (
            <a key={slug} className={`linktopic theme${id}`} href={`#${slug}`}>
              <span className="drift">
                <span className="disc">
                  <Image
                    src={`${media}/thumbnails/thumbnail_${id}.webp`}
                    alt=""
                    width={760}
                    height={760}
                  />
                  <span className="cta" aria-hidden="true">
                    <span>Explore now</span>
                    <Arrow />
                  </span>
                </span>
              </span>
              <h2>{title}</h2>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

function TopicView({ topic }: { topic: Topic }) {
  const { id, title, copy, tools, frames } = topic;
  return (
    <main id={topic.slug} tabIndex={-1} className={`topicpage theme${id}`} data-topic={id}>
      <Sequence key={id} topic={id} title={title} frames={frames} />
      <section className="words">
        <p>
          {copy.split("\n").map((line, i) => (
            <Fragment key={i}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </p>
        <div className="software">
          <h3>Tools</h3>
          <div>
            {tools.map((tool) => (
              <a
                key={tool}
                href={software[tool]}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 text-lg rounded-full border border-cyan-400/30 text-cyan-300 hover:bg-cyan-400 hover:text-black transition"
              >
                {tool}
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

// 3. Animation sequence and controls
type Position = {
  at: number;
  phase: "running" | "arrow" | "hold" | "reset" | "all";
  round: number;
};

const initial: Position = { at: 0, phase: "running", round: 1 };
const paths = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  tiles: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  play: "M6 4l13 8-13 8Z",
  pause: "M8 5v14M16 5v14",
  restart: "M4 4v6h6 M4 10a8.5 8.5 0 1 1 1 7",
  enlarge: "M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5",
};

function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      width={name === "arrow" ? 22 : 20}
      height={name === "arrow" ? 22 : 20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

// Pause the remaining delay when the page is hidden, offscreen or in the reader.
function usePlaybackClock(
  pos: Position,
  stopped: boolean,
  video: boolean,
  last: number,
  topic: number,
  failed: boolean,
  move: (p: Position) => void,
) {
  const timer = useRef<{ key: Position; remaining: number } | null>(null);
  useEffect(() => {
    if (stopped || pos.phase === "all" || (pos.phase === "running" && video && !failed)) return;
    const { phase, at, round } = pos;
    const fork = (topic === 1 && at >= 2) || (topic === 4 && at >= 1 && at <= 3);
    const delay =
      phase === "hold"
        ? 5500
        : phase === "reset"
          ? 395
          : phase === "arrow"
            ? fork
              ? 530
              : 375
            : failed
              ? 900
              : at === 0
                ? 1000
                : 1500;
    const remaining = timer.current?.key === pos ? timer.current.remaining : delay;
    const started = performance.now();
    const id = window.setTimeout(() => {
      if (phase === "reset") move({ ...initial, round: round + 1 });
      else if (phase === "hold") move({ ...pos, phase: "reset" });
      else if (phase === "arrow") move({ ...pos, at: at + 1, phase: "running" });
      else move({ ...pos, phase: at === last ? "hold" : "arrow" });
    }, remaining);
    return () => {
      window.clearTimeout(id);
      timer.current = {
        key: pos,
        remaining: Math.max(0, remaining - (performance.now() - started)),
      };
    };
  }, [pos, stopped, video, failed, last, move, topic]);
}

type FilmProps = {
  frame: Frame;
  topic: number;
  state: "ready" | "playing" | "still";
  stopped: boolean;
  onEnd: () => void;
  onRefused: () => void;
  onFailure: (file: string) => void;
};

function Film({ frame, topic, state, stopped, onEnd, onRefused, onFailure }: FilmProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const monitor = topic === 2 && frame.file === "6_7.mp4";
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let disposed = false;
    function seekEnd() {
      if (el && Number.isFinite(el.duration)) el.currentTime = Math.max(0, el.duration - 0.02);
    }
    if (state === "ready") {
      // Reuse the downloaded movie for subsequent loops.
      el.pause();
      if (el.currentTime > 0) el.currentTime = 0;
      canvas.current?.removeAttribute("data-saved");
    } else if (state === "still") {
      el.pause();
      if (!el.ended) {
        if (el.readyState >= 1) seekEnd();
        else el.addEventListener("loadedmetadata", seekEnd, { once: true });
      }
    } else if (state === "playing" && !stopped) {
      el.muted = true;
      el.play().catch((err: DOMException) => {
        if (disposed || err.name === "AbortError") return;
        if (err.name === "NotAllowedError") onRefused();
        else onFailure(frame.file);
      });
    } else el.pause();
    return () => {
      disposed = true;
      el.removeEventListener("loadedmetadata", seekEnd);
      el.pause();
    };
  }, [frame.file, state, stopped, onRefused, onFailure]);
  // A browser may discard a paused video frame when a second clip starts.
  function freeze(el: HTMLVideoElement) {
    const c = canvas.current;
    if (!c || !el.videoWidth || el.readyState < 2) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    c.width = el.videoWidth;
    c.height = el.videoHeight;
    ctx.drawImage(el, 0, 0);
    c.setAttribute("data-saved", "");
  }
  return (
    <>
      <video
        ref={ref}
        muted
        playsInline
        preload={state === "ready" ? "metadata" : "auto"}
        aria-label={frame.caption}
        src={`${media}/${topic}/${frame.file}`}
        data-focus={monitor && state === "still" ? "" : undefined}
        onTimeUpdate={(e) => {
          if (monitor)
            e.currentTarget.toggleAttribute(
              "data-focus",
              state === "still" || e.currentTarget.currentTime > 1.3,
            );
        }}
        onSeeked={(e) => {
          if (state === "still") freeze(e.currentTarget);
        }}
        onEnded={(e) => {
          if (state !== "playing" || !e.currentTarget.ended) return;
          freeze(e.currentTarget);
          onEnd();
        }}
        onError={() => onFailure(frame.file)}
      />
      <canvas ref={canvas} aria-hidden="true" />
    </>
  );
}

type SequenceProps = { topic: number; title: string; frames: Frame[] };

function Sequence({ topic, title, frames }: SequenceProps) {
  const grid = useRef<HTMLDivElement>(null);
  const origin = useRef<{ button: HTMLButtonElement; y: number } | null>(null);
  const [pos, move] = useState<Position>(initial);
  const [paused, setPaused] = useState(false);
  const [visible, show] = useState(false);
  const [inspect, open] = useState<number | null>(null);
  const [failed, fail] = useState<string[]>([]);
  const last = frames.length - 1;
  const { at, phase, round } = pos;
  const file = frames[at].file;
  const all = phase === "all";
  const stopped = paused || all || !visible || inspect !== null;
  const pause = useCallback(() => setPaused(true), []);
  const onFailure = useCallback((file: string) => {
    fail((old) => (old.includes(file) ? old : [...old, file]));
  }, []);
  const showAll = useCallback(() => {
    setPaused(true);
    move((p) => ({ ...p, at: last, phase: "all" }));
  }, [last]);
  const restart = () => {
    setPaused(false);
    fail([]);
    move((p) => ({ ...initial, round: p.round + 1 }));
  };
  usePlaybackClock(pos, stopped, file.endsWith(".mp4"), last, topic, failed.includes(file), move);

  useEffect(() => {
    const node = grid.current;
    if (!node) return;
    let near = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      show(near && !document.hidden);
    }
    function checkMotion() {
      if (reduced.matches) showAll();
    }
    const observer = new IntersectionObserver((entries) => {
      near = entries[entries.length - 1].isIntersecting;
      update();
    });
    observer.observe(node);
    const initialCheck = requestAnimationFrame(checkMotion);
    document.addEventListener("visibilitychange", update);
    reduced.addEventListener("change", checkMotion);
    return () => {
      cancelAnimationFrame(initialCheck);
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      reduced.removeEventListener("change", checkMotion);
    };
  }, [showAll]);
  const close = useCallback(() => {
    open(null);
    requestAnimationFrame(() => {
      const saved = origin.current;
      if (saved?.button.isConnected) {
        saved.button.focus({ preventScroll: true });
        window.scrollTo({ top: saved.y, behavior: "instant" });
      }
    });
  }, []);

  const toggleLabel = paused ? "Play animation" : "Pause animation";
  return (
    <>
      <div className="navline">
        <a className="backlink" href="#topics">
          <Icon name="arrow" />
          {heading}
        </a>
        <div className="motion-buttons" hidden={inspect !== null}>
          <button
            className="showAll"
            type="button"
            title="Hold all final frames"
            disabled={all}
            onClick={showAll}
          >
            <Icon name="tiles" />
            <span>Show all</span>
          </button>
          <button
            className="toggle"
            type="button"
            data-state={paused ? "paused" : "running"}
            aria-label={toggleLabel}
            title={toggleLabel}
            onClick={() => (all ? restart() : setPaused((p) => !p))}
          >
            <Icon name={paused ? "play" : "pause"} />
          </button>
          <button
            className="restart"
            type="button"
            aria-label="Restart animation"
            title="Restart animation"
            onClick={restart}
          >
            <Icon name="restart" />
          </button>
        </div>
      </div>
      <div className="words">
        <h1>{title}</h1>
      </div>
      <div
        className="sequence"
        ref={grid}
        hidden={inspect !== null}
        role="list"
        aria-label="Graphical abstract"
        data-phase={phase}
        data-round={round}
      >
        <Pathways topic={topic} reached={at + (phase === "arrow" ? 1 : 0)} />
        {frames.map((frame, i) => {
          const shown = i <= at;
          const done = i < at || (i === at && phase !== "running");
          const bad = failed.includes(frame.file);
          const fallback = bad && topic === 2 && i === last;
          return (
            <div
              key={frame.file}
              role="listitem"
              data-file={frame.file}
              className={"step" + (shown ? " shown" : "") + (done ? " done" : shown ? " active" : "")}
            >
              <button
                type="button"
                className="openFrame"
                aria-label={"Enlarge " + frame.caption}
                disabled={!shown}
                onClick={(e) => {
                  origin.current = { button: e.currentTarget, y: window.scrollY };
                  open(i);
                }}
              >
                <span className="shot">
                  {frame.file.endsWith(".png") || fallback ? (
                    <Image
                      src={`${media}/${topic}/${fallback ? "7.png" : frame.file}`}
                      alt={frame.caption}
                      fill
                      unoptimized
                      draggable={false}
                    />
                  ) : bad ? (
                    <span className="unavailable">Video unavailable</span>
                  ) : (
                    <Film
                      frame={frame}
                      topic={topic}
                      stopped={stopped}
                      state={done ? "still" : shown ? "playing" : "ready"}
                      onEnd={() =>
                        move((p) =>
                          p.at === i && p.phase === "running"
                            ? { ...p, phase: i === last ? "hold" : "arrow" }
                            : p,
                        )
                      }
                      onFailure={onFailure}
                      onRefused={pause}
                    />
                  )}
                </span>
                <span className="frameTitle">
                  <span className="ord">{frame.number}</span>
                  <span className="cap">{frame.caption}</span>
                  <span className="enlarge">
                    <Icon name="enlarge" />
                  </span>
                </span>
              </button>
            </div>
          );
        })}
      </div>
      {inspect !== null && (
        <Reader topic={topic} frames={frames} index={inspect} change={open} close={close} />
      )}
    </>
  );
}

// 4. Responsive arrows
type Cell = {
  left: number;
  right: number;
  top: number;
  bottom: number;
  cx: number;
  cy: number;
};

type Layout = { cells: Cell[]; phone: boolean; width: number; height: number };

function measure(step: HTMLElement): Cell {
  const shot = step.querySelector<HTMLElement>(".shot") ?? step;
  const left = step.offsetLeft;
  const top = step.offsetTop;
  return {
    left,
    top,
    right: left + step.offsetWidth,
    bottom: top + step.offsetHeight,
    cx: left + shot.offsetLeft + shot.offsetWidth / 2,
    cy: top + shot.offsetHeight / 2,
  };
}

function elbow(x: number, y: number, cx: number, end: number) {
  if (Math.abs(x - cx) < 2) return `M${cx} ${y}V${end}`;
  const mid = (y + end) / 2;
  const r = Math.min(6, Math.abs(end - y) * 0.27);
  const dx = Math.sign(cx - x) * r;
  return `M${x} ${y}V${mid - r}Q${x} ${mid} ${x + dx} ${mid}H${cx - dx}Q${cx} ${mid} ${cx} ${mid + r}V${end}`;
}

// Indexes refer to the sequence order, regardless of the grid's row direction.
const sources: Partial<Record<number, number[][]>> = {
  1: [[], [0], [1], [2], [2], [2]],
  4: [[], [0], [1], [1], [2, 3], [4], [5]],
};

function connector({ cells, phone }: Layout, topic: number, n: number, reached: number) {
  const dest = cells[n];
  const parents = sources[topic]?.[n] ?? [n - 1];
  const from = cells[parents[0]];
  const rowEnd = Math.max(...cells.filter((c) => c.top === from.top).map((c) => c.bottom));
  const chevron = (x: number, y: number, angle: number) => (
    <path
      className="tip"
      transform={`translate(${x} ${y}) rotate(${angle}) scale(${phone ? 0.64 : 0.93})`}
      d="M-7 -9l6 9-6 9 M1 -9l6 9-6 9"
    />
  );
  const downTip = (y: number) => <path className="tip" d={`M${dest.cx - 5} ${y - 4}l5 5 5-5`} />;
  const stems: string[] = [];
  let tip;

  if (topic === 1 && n >= 3) {
    // Draw the shared branch once and put one arrowhead at each outcome.
    if (phone && n === 3) {
      const x = (dest.right + from.left) / 2;
      stems.push(`M${x + 6} ${dest.cy}h-12`);
      tip = <path className="tip" d={`M${x - 2} ${dest.cy - 4}l-4 4 4 4`} />;
    } else {
      const start = rowEnd + (phone ? 1 : 3);
      const end = dest.top - (phone ? 4 : 6);
      const y = start + (end - start) * 0.37;
      const x = dest.cx;
      if (n === (phone ? 4 : 3)) {
        const r = Math.min(5, (end - y) * 0.55);
        stems.push(`M${from.cx} ${start}V${y}H${x + r}Q${x} ${y} ${x} ${y + r}V${end}`);
      } else {
        stems.push(`M${x} ${y}V${end}`);
      }
      tip = downTip(end);
    }
  } else if (topic === 4 && !phone && n === 3) {
    const x = (from.right + cells[2].left) / 2;
    const y = dest.top - 18;
    const end = dest.top - 6;
    stems.push(
      `M${x} ${from.cy - 15}V${y + 7}Q${x} ${y} ${x + 7} ${y}H${dest.cx - 7}Q${dest.cx} ${y} ${dest.cx} ${y + 7}V${end}`,
    );
    tip = downTip(end);
  } else if (Math.abs(dest.top - from.top) < 2) {
    const right = dest.left > from.left;
    const x = right ? (from.right + dest.left) / 2 : (dest.right + from.left) / 2;
    tip = chevron(x, dest.cy, right ? 0 : 180);
  } else if (
    parents.length === 1 &&
    Math.abs(from.cx - dest.cx) < 2 &&
    !(phone && topic === 4 && n === 3)
  ) {
    tip = chevron(dest.cx, (rowEnd + dest.top) / 2, 90);
  } else {
    const end = dest.top - (phone ? 5 : 7);
    for (const i of parents) {
      stems.push(elbow(cells[i].cx, rowEnd + (phone ? 2 : 4), dest.cx, end));
    }
    tip = downTip(end);
  }

  return (
    <g
      key={n}
      data-target={n}
      className={`${n <= reached ? "on " : ""}${stems.length ? "fork" : ""}`.trim()}
    >
      {stems.map((d, i) => (
        <path className="stem" pathLength={1} d={d} key={parents[i]} />
      ))}
      {tip}
    </g>
  );
}

function Pathways({ topic, reached }: { topic: number; reached: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const [layout, setLayout] = useState<Layout>();

  useEffect(() => {
    const grid = ref.current?.parentElement;
    if (!grid) return;
    const steps = Array.from(grid.querySelectorAll<HTMLElement>(":scope > .step"));
    const phone = window.matchMedia("(max-width: 720px)");
    let frame = 0;
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!grid?.clientWidth || !grid.clientHeight) return;
        setLayout({
          width: grid.clientWidth,
          height: grid.clientHeight,
          phone: phone.matches,
          cells: steps.map(measure),
        });
      });
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(grid);
    steps.forEach((step) => observer.observe(step));
    phone.addEventListener("change", schedule);
    schedule();
    return () => {
      observer.disconnect();
      phone.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, [topic]);

  return (
    <svg
      ref={ref}
      className="pathways"
      aria-hidden="true"
      viewBox={layout ? `0 0 ${layout.width} ${layout.height}` : undefined}
    >
      {layout && layout.cells.map((_, n) => (n > 0 ? connector(layout, topic, n, reached) : null))}
    </svg>
  );
}

// 5. Read a frame or replay a clip. Detail views crop the existing media.
type Crop = [label: string, x: number, y: number, width: number, height: number];
// Fractional coordinates are independent of the movie resolution.
const details: Record<string, Crop[]> = {
  "1/2_3.mp4": [["Singlet states", 0.02, 0.03, 0.522, 0.88]],
  "2/1.png": [["Serotonin", 0.55, 0.226, 0.441, 0.515]],
  "2/1_2.mp4": [["Binding site", 0.425, 0.19, 0.237, 0.278]],
  "2/2_5.mp4": [["Serotonin", 0.759, 0.053, 0.24, 0.387]],
  "2/5_6.mp4": [["Serotonin", 0.759, 0.053, 0.24, 0.387]],
  "2/6_7.mp4": [
    ["Plots", 0.418, 0.224, 0.519, 0.519],
    ["Binding site", 0.063, 0.204, 0.36, 0.536],
    ["RMSD", 0.424, 0.225, 0.507, 0.26],
    ["RMSF", 0.422, 0.49, 0.257, 0.249],
    ["H-bonds", 0.678, 0.49, 0.25, 0.249],
  ],
  "3/2_3.mp4": [["π–π stacking", 0.212, 0.09, 0.582, 0.736]],
  "4/2_3a.mp4": [["Morse potential", 0.541, 0.103, 0.458, 0.796]],
  "4/2_3b.mp4": [["Interaction energy", 0.532, 0.045, 0.466, 0.856]],
  "4/4.png": [
    ["Bonded", 0.018, 0.114, 0.302, 0.811],
    ["Nonbonded", 0.694, 0.114, 0.294, 0.811],
  ],
  "4/5.png": [
    ["Spectra", 0.5, 0.129, 0.495, 0.794],
    ["Water box", 0.02, 0.137, 0.491, 0.796],
  ],
  "4/5_6.mp4": [["Binding pocket", 0.02, 0.141, 0.466, 0.74]],
};
const autoZoom = ["2/6_7.mp4", "4/2_3a.mp4", "4/2_3b.mp4", "4/5.png"];
const full: Crop = ["Full frame", 0, 0, 1, 1];
function Note({ name }: { name: string }) {
  switch (name) {
    case "2/6_7.mp4":
      return (
        <span className="plotKey">
          <span className="calc">Backbone RMSD</span>
          <span className="expt">Ligand RMSD</span>
          <span className="rmsf">Cα RMSF</span>
          <span className="hb">H-bonds</span>
        </span>
      );
    case "4/2_3a.mp4":
      return (
        <>
          Morse potential · C≡N bond length <b>1.18 Å</b>
        </>
      );
    case "4/2_3b.mp4":
      return (
        <>
          Water interaction · N···O distance <b>2.94 Å</b>
        </>
      );
    case "4/4.png":
      return "";
    case "4/5.png":
      return (
        <>
          <span className="calc">Calculated 2236 cm⁻¹</span>{" "}
          <span className="expt">Experimental 2235 cm⁻¹</span>
        </>
      );
    case "4/5_6.mp4":
      return "";
    default:
      return null;
  }
}

type ReaderProps = {
  topic: number;
  frames: Frame[];
  index: number;
  change: (i: number) => void;
  close: () => void;
};
function Reader(props: ReaderProps) {
  return <Detail key={props.index} {...props} />;
}

function Detail({ topic, frames, index, change, close }: ReaderProps) {
  const frame = frames[index];
  const name = topic + "/" + frame.file;
  const film = frame.file.endsWith(".mp4");
  const start = autoZoom.includes(name) ? 1 : 0;
  const regions = [full, ...(details[name] || [])];
  const [view, select] = useState(start);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(film);
  const video = useRef<HTMLVideoElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const section = useRef<HTMLElement>(null);
  const replaying = useRef(false);
  const [, x, y, w, h] = regions[view];
  const ratio = ((topic === 2 ? 20 / 17 : 1.5) * w) / h;
  const crop = {
    left: (-x / w) * 100 + "%",
    top: (-y / h) * 100 + "%",
    width: 100 / w + "%",
    height: 100 / h + "%",
  };
  useEffect(() => {
    back.current?.focus({ preventScroll: true });
    section.current?.scrollIntoView({ block: "start", behavior: "instant" });
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft" && index > 0) change(index - 1);
      if (e.key === "ArrowRight" && index + 1 < frames.length) change(index + 1);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, change, close, frames.length]);
  function replay() {
    const player = video.current;
    if (!player) return;
    if (name !== "2/5_6.mp4") select(0);
    replaying.current = true;
    player.currentTime = 0;
    player.play().catch((err) => {
      if (err.name !== "AbortError") setError(true);
    });
  }
  return (
    <section className="reader" aria-label="Enlarged frame" ref={section}>
      <div className="readNav">
        <button type="button" className="return" ref={back} onClick={close}>
          <Arrow />
          <span>Back to sequence</span>
        </button>
        <div className="views">
          {regions.length > 1 &&
            regions.map(([label], i) => (
              <button key={label} type="button" aria-pressed={i === view} onClick={() => select(i)}>
                {label}
              </button>
            ))}
        </div>
        <div className="pager">
          <button
            type="button"
            aria-label="Previous frame"
            className="prevFrame"
            disabled={index === 0}
            onClick={() => change(index - 1)}
          >
            <Arrow />
          </button>
          <button
            type="button"
            aria-label="Next frame"
            className="nextFrame"
            disabled={index === frames.length - 1}
            onClick={() => change(index + 1)}
          >
            <Arrow />
          </button>
        </div>
      </div>
      <div className="readArea">
        <div className="visual">
          <div
            className="viewport"
            style={{ aspectRatio: String(ratio), width: "min(100%, " + ratio * 71 + "vh)" }}
          >
            {film && !error ? (
              <video
                ref={video}
                muted
                playsInline
                preload="auto"
                src={media + "/" + name}
                aria-label={frame.caption}
                style={crop}
                onLoadedMetadata={(e) => {
                  const v = e.currentTarget;
                  if (!replaying.current && Number.isFinite(v.duration))
                    v.currentTime = Math.max(0, v.duration - 0.02);
                }}
                onPlaying={() => setLoading(false)}
                onSeeked={() => setLoading(false)}
                onError={() => setError(true)}
                onEnded={() => {
                  replaying.current = false;
                  if (name !== "2/5_6.mp4") select(start);
                }}
              />
            ) : error && name !== "2/6_7.mp4" ? (
              <span role="status">Video unavailable</span>
            ) : (
              <Image
                src={media + "/" + (error ? "2/7.png" : name)}
                alt={frame.caption}
                width={1200}
                height={topic === 2 ? 1020 : 800}
                style={crop}
                unoptimized
              />
            )}
            {loading && !error && (
              <span className="loading-media" role="status">
                Loading frame…
              </span>
            )}
          </div>
        </div>
        <div className="explanation">
          <div className="number">STEP {frame.number}</div>
          <h2>{frame.caption}</h2>
          <div className="reading">{frame.description}</div>
          <div className="values">
            <Note name={name} />
          </div>
          {film && !error && (
            <button type="button" className="replay" onClick={replay}>
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 4l12 8-12 8Z" />
              </svg>
              Replay clip
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

// 6. Existing counter, back-to-top button and credits
function ResearchFooter() {
  return (
    <footer>
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 items-end mt-25 pb-0">
        {/* LEFT — VISITOR MAP */}

        <div className="flex flex-col items-center lg:items-start">
          <a
            className="counter"
            href="http://s01.flagcounter.com/more/PPaE"
            target="_blank"
            rel="noopener noreferrer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://s01.flagcounter.com/count2/PPaE/bg_021B38/txt_FFFFFF/border_030024/columns_3/maxflags_12/viewers_Global+Visitors/labels_1/pageviews_1/flags_0/percent_0/"
              alt="Global Visitors"
              referrerPolicy="no-referrer"
              ref={(image) => {
                // A blocked third-party image can fail before React hydrates.
                if (image?.complete && !image.naturalWidth) image.hidden = true;
              }}
              onError={(event) => {
                event.currentTarget.hidden = true;
              }}
              className="opacity-85 hover:opacity-100 transition duration-300 rounded-xl"
            />

            <span>Global Visitors</span>
          </a>
        </div>

        {/* CENTER — BACK TO TOP */}

        <div className="flex justify-center">
          <button
            onClick={() => {
              document.documentElement.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            className="flex flex-col items-center text-cyan-300 hover:text-white hover:-translate-y-2 transition-all duration-300 animate-[pulse_1.2s_infinite]"
          >
            <div className="text-7xl leading-none mb-2 drop-shadow-[0_0_25px_rgba(34,211,238,0.9)]">
              ↑
            </div>

            <span className="text-2xl tracking-[0.28em] font-bold drop-shadow-[0_0_25px_rgba(34,211,238,0.9)]">
              BACK TO TOP
            </span>
          </button>
        </div>

        {/* RIGHT — COPYRIGHT */}

        <div className="flex flex-col items-center lg:items-end text-white-300 text-center">
          <span className="text-2xl font-semibold">© 2026 PMLab</span>

          <span className="text-xl mt-2">Designed by Sourav Bhandari</span>
        </div>
      </div>
    </footer>
  );
}

// 7. Research styles
const researchCSS = `
/* Scoped to the research layout. The menu keeps its shared appearance and fits smaller screens. */
.pml-research .counter img:not([hidden]) + span { display: none; }
.pml-research .counter img[hidden] { display: none; }
.pml-research [hidden] { display: none !important; }
.pml-research { color-scheme: dark; --night: #050915; --ice: #61eaff; min-height: 100svh; display: flex; flex-direction: column; background: var(--night); color: #f4f7ff; -webkit-font-smoothing: antialiased; }
:where(.pml-research) main { flex: 1; }
body:has(.pml-research) > header button { position: relative; z-index: 2; }
body:has(.pml-research) > header [aria-expanded="false"] + div { visibility: hidden; }
body:has(.pml-research) > header [aria-expanded] + div > div { max-height: calc(100svh - 58px); overflow: auto; }
:where(.pml-research) .intro { max-width: 1170px; width: 91%; padding-top: clamp(158px, 12vw, 200px); text-align: center; margin: 0 auto; }
:where(.pml-research) .intro h1,
:where(.pml-research) .words h1 { font-weight: 700; text-wrap: balance; letter-spacing: -0.035em; line-height: 1.08; }
:where(.pml-research) .intro h1 { font-size: clamp(40px, 4.25vw, 66px); }
:where(.pml-research) .intro p { max-width: 1110px; margin: 24px auto 0; color: #c9d3e4; font-size: clamp(18px, 1.34vw, 21px); text-wrap: pretty; line-height: 1.62; }
:where(.pml-research) .scrolldown { display: inline-flex; align-items: center; gap: 14px; margin: 32px 0 5px; color: var(--ice); font-weight: 600; font-size: 14px; line-height: 24px; letter-spacing: 0.29em; text-transform: uppercase; }
:where(.pml-research) .scrolldown svg { transform: rotate(90deg); transition: translate 0.3s; }
:where(.pml-research) .scrolldown:hover svg { translate: 0 4px; }
:where(.pml-research) .scrolldown:before,
:where(.pml-research) .scrolldown:after { content: ""; height: 1px; width: 48px; background: linear-gradient(90deg, transparent, #74d8ff59); }
:where(.pml-research) .scrolldown:after { transform: scaleX(-1); }
:where(.pml-research) #topics { padding: 56px 0 10px; display: flex; justify-content: center; scroll-margin-top: 0; }
:where(.pml-research) .mosaic { display: grid; grid-template-columns: 29.5% 41% 29.5%; grid-template-areas: "a hero b" "c hero d"; align-items: start; row-gap: clamp(34px, 4.7vh, 60px); width: min(96vw, 1480px, 174vh); min-width: min(94vw, 985px); container-type: inline-size; }
:where(.pml-research) .theme1 { --tone: 185, 144, 255; grid-area: a; }
:where(.pml-research) .theme2 { --tone: 82, 227, 242; grid-area: b; }
:where(.pml-research) .theme3 { --tone: 99, 201, 173; grid-area: c; }
:where(.pml-research) .theme4 { --tone: 255, 186, 99; grid-area: d; }
:where(.pml-research) .coverart { display: block; align-self: center; width: 100%; height: auto; grid-area: hero; user-select: none; pointer-events: none; }
:where(.pml-research) .linktopic { display: flex; align-items: center; flex-direction: column; justify-self: center; width: 100%; text-align: center; outline: none; }
:where(.pml-research) .linktopic h2 { font-size: clamp(17px, 1.57cqw, 24px); font-weight: 700; letter-spacing: -0.02em; line-height: 1.25; color: #eef4ff; max-width: 95%; text-wrap: balance; margin-top: 1.6cqw; transition: color 0.28s; }
:where(.pml-research) .drift { display: block; width: 76%; aspect-ratio: 1; position: relative; }
:where(.pml-research) .disc { display: block; position: absolute; inset: 0; overflow: hidden; isolation: isolate; border-radius: 50%; background: #050c20; box-shadow: 0 0 0 1.15px rgba(var(--tone), 0.5), 0 0 40px rgba(var(--tone), 0.07), 0 9px 34px #0003; transition: box-shadow 0.38s, transform 0.45s cubic-bezier(0.17, 0.8, 0.2, 1); }
:where(.pml-research) .disc img { width: 100%; height: 100%; object-fit: cover; }
:where(.pml-research) .disc:after { content: ""; position: absolute; inset: 0; opacity: 0; background: linear-gradient( 0deg, rgba(1, 4, 18, 0.94), rgba(1, 5, 17, 0.67) 22%, transparent 50% ); transition: opacity 0.35s; }
:where(.pml-research) .cta { position: absolute; bottom: 12.5%; left: 0; width: 100%; z-index: 1; display: flex; gap: 9px; align-items: center; justify-content: center; color: white; font-size: clamp(15px, 1.35cqw, 21px); font-weight: 650; opacity: 0; transform: translateY(10px); transition: opacity 0.3s, transform 0.4s cubic-bezier(0.18, 0.68, 0.29, 1); }
:where(.pml-research) .cta svg { color: rgb(var(--tone)); width: 1.16em; height: 1.16em; stroke-width: 2.45; }
:where(.pml-research) .linktopic:is(:focus-visible, :hover) h2 { color: rgb(var(--tone)); }
:where(.pml-research) .linktopic:is(:focus-visible, :hover) .disc { transform: translateY(-5px) scale(1.08); box-shadow: 0 0 0 2px rgb(var(--tone)), 0 0 25px rgba(var(--tone), 0.25), 0 0 76px rgba(var(--tone), 0.13); }
:where(.pml-research) .linktopic:is(:focus-visible, :hover) .disc:after,
:where(.pml-research) .linktopic:is(:focus-visible, :hover) .cta { opacity: 1; transform: none; }
@keyframes pmlFloatTopic { from { transform: translateY(-8px); } to { transform: translateY(8px); } }

@media (prefers-reduced-motion: no-preference) and (hover: hover) { :where(.pml-research) .drift { animation: pmlFloatTopic 3.3s ease-in-out alternate infinite; } :where(.pml-research) .theme2 .drift { animation-delay: -2.6s; animation-duration: 3.55s; } :where(.pml-research) .theme3 .drift { animation-delay: -3.65s; animation-duration: 3.8s; } :where(.pml-research) .theme4 .drift { animation-delay: -1.14s; animation-duration: 3.2s; } :where(.pml-research) .linktopic:is(:hover, :focus-visible) .drift { animation-play-state: paused; } }
:where(.pml-research) footer { padding: 0 32px 74px; }
:where(.pml-research) footer > div { margin-top: 86px; }
:where(.pml-research) footer button { cursor: pointer; }
:where(.pml-research) .counter span { color: var(--ice); font-size: 17px; }
:where(.pml-research) .counter span:not([hidden]) { display: flex; align-items: center; gap: 9px; }
:where(.pml-research) .counter span:not([hidden])::before { content: ""; width: 18px; height: 18px; border: 1px solid #62ddee; border-radius: 50%; background: radial-gradient(ellipse 4px 9px at center, transparent 75%, #62ddee 80% 91%, transparent 98%), linear-gradient(transparent 46%, #62ddee 47% 53%, transparent 54%); }
:where(.pml-research) .topicpage { margin: 0 auto; width: min(90%, 1320px); padding-top: 170px; }
:where(.pml-research) .backlink { display: inline-flex; align-items: center; gap: 10px; color: var(--ice); font-size: 17px; font-weight: bold; }
:where(.pml-research) .backlink svg { transform: rotate(180deg); }
:where(.pml-research) .backlink:hover { text-decoration: underline; }
:where(.pml-research) .words { grid-area: text; }
:where(.pml-research) .words h1 { font-size: clamp(36px, 3.16vw, 53px); margin: 0 0 26px; line-height: 1.14; }
:where(.pml-research) .words p { font-size: clamp(17px, 1.4vw, 22px); color: #d3daea; line-height: 1.64; }
:where(.pml-research) .software { grid-area: tools; }
:where(.pml-research) .software h3 { font-size: 24px; font-weight: bold; color: var(--ice); margin: 0 0 15px; }
:where(.pml-research) .software > div { display: flex; flex-wrap: wrap; gap: 11px; }
:where(.pml-research) .software a { font-size: 16px; color: var(--ice); }
:where(.pml-research) .software a:hover { color: #041022; }
:where(.pml-research) a:focus-visible:not(.linktopic),
:where(.pml-research) button:focus-visible { outline: 2px solid var(--ice); outline-offset: 5px; }

@media (max-width: 1023px) { :where(.pml-research) footer > div { gap: 32px; } :where(.pml-research) footer { padding: 0 18px 44px; } :where(.pml-research) .topicpage { max-width: 710px; padding-top: 150px; } body:has(.pml-research) > header > div > div:first-child > div:nth-child(2) h2 { font-size: 19px; } body:has(.pml-research) > header > div > div:first-child { gap: 18px; } body:has(.pml-research) > header .group { gap: 11px; } body:has(.pml-research) > header .group img { width: 48px; } }

@media (max-width: 900px) { :where(.pml-research) .intro { padding-top: 144px; } :where(.pml-research) .intro p { font-size: 17px; } :where(.pml-research) .mosaic { width: min(92vw, 690px); min-width: 0; grid-template-columns: 48% 48%; column-gap: 4%; grid-template-areas: "hero hero" "a b" "c d"; row-gap: 34px; } :where(.pml-research) .coverart { justify-self: center; width: min(98%, 440px); } :where(.pml-research) .drift { width: 84%; } :where(.pml-research) .linktopic h2 { font-size: clamp(14px, 3.9cqw, 20px); margin-top: 16px; max-width: 100%; } :where(.pml-research) #topics { padding-top: 28px; } :where(.pml-research) .scrolldown { margin-top: 24px; font-size: 12px; } :where(.pml-research) .scrolldown:before, :where(.pml-research) .scrolldown:after { width: 26px; } :where(.pml-research) footer > div { margin-top: 56px; } }

@media (max-width: 767px) { body:has(.pml-research) > header { padding: 24px 5vw !important; } body:has(.pml-research) > header button[aria-expanded] { width: 52px; height: 52px; gap: 6px; } body:has(.pml-research) > header button[aria-expanded] div { height: 2px; width: 25px; } body:has(.pml-research) > header [aria-expanded="true"] + div { width: min(420px, 91vw); } body:has(.pml-research) > header [aria-expanded] + div > div { padding: 23px; min-width: 0; margin-left: 62px; border-radius: 24px; } body:has(.pml-research) > header [aria-expanded] + div > div > div { font-size: 18px; gap: 18px; } body:has(.pml-research) > header .group img { width: 42px; } body:has(.pml-research) > header .group h1 { font-size: 23px; } body:has(.pml-research) > header .group p { font-size: 10.5px; } body:has(.pml-research) > header .group { gap: 10px; } :where(.pml-research) .intro, :where(.pml-research) .topicpage { padding-top: 115px; } :where(.pml-research) .intro h1 { font-size: clamp(30px, 8.9vw, 42px); } :where(.pml-research) .intro p { font-size: 16px; margin-top: 18px; line-height: 1.58; text-align: left; } :where(.pml-research) .topicpage .words h1 { font-size: clamp(29px, 7vw, 37px); margin-bottom: 18px; } :where(.pml-research) .software a { font-size: 15px; } :where(.pml-research) footer span { font-size: 17px !important; } :where(.pml-research) footer button > div { font-size: 48px !important; } }

@media (hover: none), (pointer: coarse) { :where(.pml-research) .cta { opacity: 1; transform: none; width: clamp(31px, 8cqw, 44px); height: clamp(31px, 8cqw, 44px); right: 10%; bottom: 10%; left: auto; justify-content: center; background: #040b1de8; border: 1px solid rgba(var(--tone), 0.85); border-radius: 50%; } :where(.pml-research) .cta span { display: none; } :where(.pml-research) .linktopic:hover .disc { transform: none; } :where(.pml-research) .linktopic:hover .disc:after { opacity: 0; } }

@media (prefers-reduced-motion: reduce) { html:has(.pml-research) { scroll-behavior: auto; } :where(.pml-research) *, :where(.pml-research) *:before, :where(.pml-research) *:after { transition: none !important; animation: none !important; } :where(.pml-research) .linktopic:is(:hover, :focus-visible) .disc { transform: none; } }

@media (min-width: 901px) and (min-aspect-ratio: 8/5) { :where(.pml-research) #topics { padding-top: 4.2vh; } :where(.pml-research) .mosaic { width: min(96vw, 1480px, 158vh); row-gap: 3.75vh; } :where(.pml-research) .linktopic h2 { font-size: clamp(17px, 1.54cqw, 24px); margin-top: 1.35cqw; } }

@media (max-width: 767px) { body:has(.pml-research) > header > div > div:first-child > div:nth-child(2) { display: flex; position: absolute; left: 5vw; top: 84px; } body:has(.pml-research) > header > div > div:first-child > div:nth-child(2) h2 { font-size: clamp(14px, 4vw, 18px); line-height: 1.3; } :where(.pml-research) .intro, :where(.pml-research) .topicpage { padding-top: 169px; } }

@media (hover: none), (pointer: coarse), (max-width: 650px) { :where(.pml-research) .disc .cta { opacity: 1; display: flex; align-items: center; justify-content: center; width: clamp(30px, 8.3cqw, 42px); height: clamp(30px, 8.3cqw, 42px); top: auto; left: auto; bottom: 12%; right: 12%; background: #05112bfa; border: 1px solid rgb(var(--tone)); transform: none; z-index: 4; border-radius: 50%; } :where(.pml-research) .disc .cta span { display: none; } :where(.pml-research) .disc .cta svg { color: white; width: 19px; height: 19px; } }

/* Turn the artwork towards the centre, keeping the caption and control level. */

@media (prefers-reduced-motion: no-preference) { :where(.pml-research) .linktopic { --turn-angle: 14deg; } :where(.pml-research) .linktopic:is(.theme2, .theme4) { --turn-angle: -14deg; } :where(.pml-research) .disc img { display: block; transform-origin: center; transform: rotate(0deg); transition: transform 0.65s cubic-bezier(0.25, 0.65, 0.24, 1); } :where(.pml-research) .linktopic:focus-visible .disc img { transform: rotate(var(--turn-angle)); transition-duration: 0.86s; } @media (hover: hover) and (pointer: fine) { :where(.pml-research) .linktopic:hover .disc img { transform: rotate(var(--turn-angle)); transition-duration: 0.86s; } } }

:where(.pml-research) .topicpage { max-width: 1480px; width: min(91%, 1480px); padding-top: clamp(138px, 10.6vw, 178px); }
:where(.pml-research) .navline,
:where(.pml-research) .motion-buttons { display: flex; align-items: center; justify-content: space-between; }
:where(.pml-research) .motion-buttons { gap: 9px; }
:where(.pml-research) .motion-buttons button { width: 40px; height: 40px; display: grid; place-items: center; color: #b0e6fc; border: 1px solid #263f57; background: #081224; border-radius: 50%; cursor: pointer; transition: background 0.22s, color 0.22s; }
:where(.pml-research) .motion-buttons button:hover,
:where(.pml-research) .motion-buttons button:focus-visible { color: var(--ice); border-color: var(--ice); background: #102238; }
:where(.pml-research) .motion-buttons button.toggle svg { stroke-width: 3.4; }
:where(.pml-research) .motion-buttons button.toggle[data-state="paused"] svg { stroke-width: 1.8; fill: currentColor; }
:where(.pml-research) .topicpage .words h1 { margin: 15px 0 0; letter-spacing: -0.031em; line-height: 1.1; font-weight: 700; font-size: clamp(33px, 3vw, 47px); text-wrap: balance; }
:where(.pml-research) .topicpage .words p { margin: 0 auto; font-size: clamp(17px, 1.36vw, 21px); line-height: 1.65; }
:where(.pml-research) .topicpage .software { margin-top: 30px; }
:where(.pml-research) .sequence[data-phase="reset"] { opacity: 0; }
:where(.pml-research) .pathways { position: absolute; inset: 0; overflow: visible; pointer-events: none; width: 100%; height: 100%; }
:where(.pml-research) .pathways g { opacity: 0; transition: opacity 0.28s; stroke: #4acff7; stroke-linecap: round; stroke-linejoin: round; fill: none; }
:where(.pml-research) .pathways g.on { opacity: 0.82; }
:where(.pml-research) .pathways .stem { stroke-width: 1.35; stroke: currentColor; color: #5cdafa; stroke-dashoffset: 1; stroke-dasharray: 1; transition: stroke-dashoffset 0.46s ease; }
:where(.pml-research) .pathways g.on .stem { stroke-dashoffset: 0; }
:where(.pml-research) .pathways .tip { stroke: #56e4ff; stroke-width: 2.1; opacity: 0; transition: opacity 0.27s 0.12s; }
:where(.pml-research) .pathways .fork .tip { transition-delay: 0.32s; }
:where(.pml-research) .pathways g.on .tip { opacity: 1; }
:where(.pml-research) .step { opacity: 0; transform: scale(0.965); transition: opacity 0.42s, transform 0.48s cubic-bezier(0.17, 0.7, 0.28, 1); }
:where(.pml-research) .step.shown { opacity: 1; transform: none; }
:where(.pml-research) .step img,
:where(.pml-research) .step video,
:where(.pml-research) .step canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: contain; }
:where(.pml-research) .step canvas { visibility: hidden; }
:where(.pml-research) .step canvas[data-saved] { visibility: visible; }
:where(.pml-research) .step .shot:has(canvas[data-saved]) video { visibility: hidden; }
:where(.pml-research) .step.done { transition: box-shadow 0.45s; }
:where(.pml-research) .step .unavailable { position: absolute; inset: 0; display: grid; align-content: center; text-align: center; color: #a9c6da; padding: 8px; font-size: 14px; background: #091020; }

@media (max-width: 850px) { :where(.pml-research) .sequence, :where(.pml-research) .theme2 .sequence, :where(.pml-research) .theme4 .sequence { max-width: 600px; margin-block: 28px 34px; } :where(.pml-research) .topicpage .words h1 { font-size: clamp(28px, 5.7vw, 37px); margin-top: 12px; line-height: 1.16; } :where(.pml-research) .topicpage .words p { font-size: 16.5px; line-height: 1.56; } :where(.pml-research) .motion-buttons { gap: 6px; } :where(.pml-research) .backlink { font-size: 16px; gap: 6px; } :where(.pml-research) .step { border-radius: 9px; } :where(.pml-research) .pathways .tip { stroke-width: 1.6; } :where(.pml-research) .pathways .stem { stroke-width: 1; } }

@media (max-width: 767px) { :where(.pml-research) .topicpage { padding-top: 150px; } }

@media (max-width: 370px) { :where(.pml-research) .backlink { font-size: 14px; } :where(.pml-research) .motion-buttons button { width: 36px; height: 36px; } }

@media (prefers-reduced-motion: reduce) { :where(.pml-research) .sequence, :where(.pml-research) .step, :where(.pml-research) .step.done, :where(.pml-research) .pathways * { transition: none !important; } }

:where(.pml-research) .sequence .step:not(.shown),
:where(.pml-research) .pathways g:not(.on) { transition: none !important; }

:where(.pml-research) .topicpage { width: min(92%, 1450px); }
:where(.pml-research) .sequence,
:where(.pml-research) .theme2 .sequence,
:where(.pml-research) .theme4 .sequence { width: 100%; max-width: none; aspect-ratio: auto; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); column-gap: clamp(36px, 3.6vw, 60px); row-gap: clamp(46px, 4vw, 64px); margin: 32px auto 38px; align-items: start; }
:where(.pml-research) .sequence[hidden],
:where(.pml-research) .reader[hidden],
:where(.pml-research) .replay[hidden],
:where(.pml-research) .views:empty { display: none; }
:where(.pml-research) .step { position: relative; grid-column: span 2; overflow: visible; border-radius: 0; background: none; align-self: start; }
:where(.pml-research) .step:not(.shown) { visibility: hidden; }
:where(.pml-research) .shot { display: block; position: relative; background: #030715; aspect-ratio: 3/2; border-radius: 16px; overflow: hidden; box-shadow: 0 0 0 1px #7faee022; transition: box-shadow 0.36s; }
:where(.pml-research) .active .shot { box-shadow: 0 0 0 1px rgba(var(--tone), 0.6), 0 0 14px rgba(var(--tone), 0.075); }
:where(.pml-research) .theme2 .shot { aspect-ratio: 1.36; }
:where(.pml-research) .theme2 .step:nth-of-type(5) .shot { aspect-ratio: 2.01; }
:where(.pml-research) .theme2 .step:nth-of-type(5) :is(canvas, video) { object-fit: cover; object-position: center 46%; }
:where(.pml-research) .theme4 .step:nth-of-type(3),
:where(.pml-research) .theme4 .step:nth-of-type(4) { width: 100%; }
:where(.pml-research) .openFrame { display: block; width: 100%; text-align: left; color: inherit; cursor: zoom-in; border-radius: 16px; }
:where(.pml-research) .frameTitle { display: flex; align-items: center; gap: 11px; margin: 12px 0 0; min-height: 30px; font-weight: 650; font-size: clamp(17px, 1.4vw, 21px); line-height: 1.24; letter-spacing: -0.02em; color: #f5f9ff; }
:where(.pml-research) .ord { color: rgb(var(--tone)); font: 600 clamp(14px, 1.16vw, 17px) / 1.1 ui-monospace, monospace; letter-spacing: 0.01em; padding-right: 11px; border-right: 1px solid #b2d1ff4f; align-self: center; }
:where(.pml-research) .enlarge { color: #8da6bf; margin-left: auto; display: grid; place-items: center; min-width: 26px; min-height: 26px; }
:where(.pml-research) .enlarge svg { width: 19px; height: 19px; }
:where(.pml-research) .openFrame:is(:focus-visible, :hover) .shot { box-shadow: 0 0 0 1.5px rgb(var(--tone)), 0 0 28px rgba(var(--tone), 0.15); }
:where(.pml-research) .openFrame:is(:focus-visible, :hover) :is(.enlarge, .cap) { color: rgb(var(--tone)); }
:where(.pml-research) .note,
:where(.pml-research) .values { color: #bfd0e5; font-size: clamp(15px, 1.15vw, 18px); line-height: 1.48; margin-top: 4px; text-wrap: pretty; }
:where(.pml-research) .note b { color: #fff; white-space: nowrap; }
:where(.pml-research) .plotKey,
:where(.pml-research) .theme4 .note:has(.calc) { display: flex; flex-wrap: wrap; gap: 5px 18px; }
:where(.pml-research) .calc,
:where(.pml-research) .expt,
:where(.pml-research) .rmsf,
:where(.pml-research) .hb { display: inline-flex; align-items: center; gap: 7px; white-space: nowrap; }
:where(.pml-research) :is(.calc, .expt, .rmsf, .hb):before { content: ""; width: 9px; height: 9px; border-radius: 100%; background: var(--dot); }
:where(.pml-research) .calc { --dot: #67edff; }
:where(.pml-research) .expt { --dot: #ffc46b; }
:where(.pml-research) .rmsf { --dot: #c8acff; }
:where(.pml-research) .hb { --dot: #56ebbd; }
:where(.pml-research) .motion-buttons .showAll,
:where(.pml-research) .reader button { display: inline-flex; align-items: center; gap: 8px; width: auto; font-size: 15px; color: #bfe9fd; border-radius: 25px; background: #081224; border: 1px solid #284159; min-height: 40px; padding: 0 16px; font-weight: 600; cursor: pointer; }
:where(.pml-research) .motion-buttons .showAll svg { width: 17px; }
:where(.pml-research) .motion-buttons .showAll:disabled { opacity: 0.5; cursor: default; }
:where(.pml-research) .reader { margin: 28px 0 38px; scroll-margin-top: 15px; }
:where(.pml-research) .readNav,
:where(.pml-research) .pager,
:where(.pml-research) .views { display: flex; align-items: center; gap: 10px; }
:where(.pml-research) .readNav { justify-content: space-between; flex-wrap: wrap; margin-bottom: 18px; }
:where(.pml-research) .views { flex-wrap: wrap; justify-content: center; gap: 7px; }
:where(.pml-research) .return svg,
:where(.pml-research) .prevFrame svg { transform: rotate(180deg); }
:where(.pml-research) .reader button:hover,
:where(.pml-research) .reader button[aria-pressed="true"] { color: #78efff; border-color: #56c6dc; background: #0c2639; }
:where(.pml-research) .reader button:disabled { opacity: 0.35; cursor: default; }
:where(.pml-research) .pager button { padding: 0; width: 40px; justify-content: center; }
:where(.pml-research) .readArea { display: grid; grid-template-columns: minmax(0, 1fr) minmax(235px, 23%); gap: 3%; align-items: center; }
:where(.pml-research) .visual { width: 100%; justify-self: center; }
:where(.pml-research) .viewport { position: relative; isolation: isolate; overflow: hidden; margin: auto; max-width: 100%; border-radius: 16px; background: #030614; box-shadow: 0 0 0 1px #203044; }
:where(.pml-research) .viewport > * { display: block; position: absolute; max-width: none; max-height: none; object-fit: fill; }
:where(.pml-research) .explanation h2 { font-weight: 700; font-size: clamp(22px, 2vw, 34px); line-height: 1.15; color: white; letter-spacing: -0.025em; margin: 12px 0 15px; text-wrap: balance; }
:where(.pml-research) .explanation .number { font-size: 15px; font-weight: bold; letter-spacing: 0.075em; color: rgb(var(--tone)); }
:where(.pml-research) .reading { font-size: clamp(16px, 1.34vw, 21px); line-height: 1.52; color: #cedff0; }
:where(.pml-research) .values:not(:empty) { margin: 16px 0 0; color: white; line-height: 1.58; font-size: 17px; }
:where(.pml-research) .values > .calc,
:where(.pml-research) .values > .expt { display: flex; }
:where(.pml-research) .reader .replay { margin-top: 22px; }
:where(.pml-research) .reader .replay[hidden] { display: none; }

@media (max-width: 1100px) { :where(.pml-research) .sequence, :where(.pml-research) .theme4 .sequence, :where(.pml-research) .theme2 .sequence { column-gap: 38px; } :where(.pml-research) .frameTitle { gap: 8px; } :where(.pml-research) .ord { padding-right: 8px; } :where(.pml-research) .readArea { grid-template-columns: 100%; gap: 22px; } :where(.pml-research) .reader .views { order: 4; width: 100%; justify-content: flex-start; } :where(.pml-research) .theme4 .step:nth-of-type(-n + 2) { width: 85%; } :where(.pml-research) .theme2 .step:nth-of-type(5) .shot { aspect-ratio: 1.88; } }

@media (max-width: 900px) { :where(.pml-research) .sequence, :where(.pml-research) .theme2 .sequence, :where(.pml-research) .theme4 .sequence { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 42px 30px; } :where(.pml-research) .step, :where(.pml-research) .theme4 .step:nth-of-type(-n + 4), :where(.pml-research) .theme2 .step:nth-of-type(5) { grid-column: span 1; } :where(.pml-research) .theme4 .step:nth-of-type(-n + 2) { width: 100%; } :where(.pml-research) .theme2 .step:last-child, :where(.pml-research) .theme4 .step:nth-of-type(5) { grid-column: span 2; } :where(.pml-research) .theme4 .step:nth-of-type(5) { width: 76%; justify-self: center; } :where(.pml-research) .theme2 .step:nth-of-type(5) .shot { aspect-ratio: 1.78; } }

@media (max-width: 610px) { :where(.pml-research) .sequence, :where(.pml-research) .theme2 .sequence, :where(.pml-research) .theme4 .sequence { grid-template-columns: 100%; row-gap: 40px; max-width: 480px; margin: 24px auto 30px; } :where(.pml-research) .theme2 .step:last-child, :where(.pml-research) .theme4 .step:nth-of-type(5) { grid-column: span 1; width: 100%; } :where(.pml-research) .motion-buttons .showAll { font-size: 14px; padding: 0 12px; } :where(.pml-research) .showAll svg { display: none; } :where(.pml-research) .step .shot { border-radius: 13px; } :where(.pml-research) .theme2 .step:nth-of-type(5) .shot { aspect-ratio: 1.72; } :where(.pml-research) .frameTitle { font-size: 18px; margin-top: 9px; gap: 10px; } :where(.pml-research) .note { font-size: 16px; } :where(.pml-research) .topicpage .words h1 { font-size: clamp(26px, 7.5vw, 36px); } :where(.pml-research) .backlink { font-size: 15px; } :where(.pml-research) .readNav { gap: 10px; } :where(.pml-research) .reader button { font-size: 14px; padding: 0 12px; } :where(.pml-research) .views { gap: 6px; } :where(.pml-research) .explanation h2 { font-size: 24px; margin: 7px 0 10px; } :where(.pml-research) .readArea { gap: 18px; } }

@media (max-width: 400px) { :where(.pml-research) .motion-buttons .showAll { padding: 0 9px; } :where(.pml-research) .motion-buttons { gap: 5px; } :where(.pml-research) .backlink { font-size: 14px; gap: 4px; } :where(.pml-research) .backlink svg { width: 17px; } :where(.pml-research) .motion-buttons button { width: 36px; height: 36px; min-height: 36px; } }

@media (max-width: 350px) { :where(.pml-research) .backlink { max-width: 100px; line-height: 1.25; } :where(.pml-research) .backlink svg { flex: none; } }
:where(.pml-research) .motion-buttons[hidden] { display: none; }
:where(.pml-research) .theme2 .step:nth-of-type(5) video { transition: transform 0.7s ease; }

/* Compact overviews. The markup retains the media's playback and keyboard order. */
:where(.pml-research) .topicpage { max-width: 1160px; width: 91%; padding-top: clamp(123px, 14.8svh, 156px); --gap: clamp(28px, 2.8vw, 41px); --board: clamp(760px, calc(207svh - 680px), 1040px); }
:where(.pml-research) .topicpage.theme2 { --board: clamp(657px, calc(161svh - 490px), 858px); }
:where(.pml-research) .topicpage.theme4 { --board: clamp(840px, calc(223svh - 610px), 1160px); }
:where(.pml-research) .topicpage .words h1 { font-size: clamp(28px, 2.4vw, 38px); margin: 9px 0 0; }
:where(.pml-research) .topicpage .sequence { width: min(100%, var(--board)); max-width: none; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 35px var(--gap); margin: 24px auto 32px; }
:where(.pml-research) .topicpage .step { grid-column: auto; align-self: start; }
:where(.pml-research) .topicpage .sequence .note { display: none; }
:where(.pml-research) .topicpage .frameTitle { font-size: clamp(15px, 1.18vw, 18px); gap: 8px; margin: 8px 0 0; line-height: 1.2; min-height: 24px; }
:where(.pml-research) .ord { font: 600 14px/1.1 ui-monospace, monospace; padding-right: 8px; }
:where(.pml-research) .cap { min-width: 0; text-wrap: balance; }
:where(.pml-research) .enlarge { min-width: 19px; min-height: 20px; }
:where(.pml-research) .enlarge svg { width: 16px; height: 16px; }
:where(.pml-research) .shot,
:where(.pml-research) .openFrame { border-radius: 12px; }
:where(.pml-research) .topicpage .words p,
:where(.pml-research) .topicpage .software { max-width: 1060px; margin-inline: auto; }
:where(.pml-research) .topicpage .words p { font-size: clamp(16px, 1.3vw, 19px); line-height: 1.62; }
:where(.pml-research) .topicpage .navline,
:where(.pml-research) .topicpage .words h1 { width: min(100%, max(1000px, var(--board))); margin-inline: auto; }
:where(.pml-research) .topicpage .sequence .step .openFrame { position: relative; }
:where(.pml-research) .theme2 .shot { aspect-ratio: 20/17; }
:where(.pml-research) .theme2 .step:nth-of-type(5) .shot { aspect-ratio: 2/1; }
:where(.pml-research) .theme2 .step:nth-of-type(5) .shot :is(video[data-focus], canvas) { object-fit: contain; object-position: center; transform: translateY(3%) scale(1.7); }

@media (min-width: 721px) { :where(.pml-research) .theme3 .step:nth-of-type(4), :where(.pml-research) .theme2 .step:nth-of-type(4) { grid-area: 2/3; } :where(.pml-research) .theme3 .step:nth-of-type(5) { grid-area: 2/2; } :where(.pml-research) .theme3 .step:nth-of-type(6) { grid-area: 2/1; } :where(.pml-research) .theme2 .step:nth-of-type(5) { grid-area: 2/1/3/3; } :where(.pml-research) .theme4 .sequence { grid-template-columns: repeat(8, minmax(0, 1fr)); margin-top: 40px; row-gap: 40px; } :where(.pml-research) .theme4 .sequence .step:nth-of-type(n) { width: 100%; grid-column: span 2; } :where(.pml-research) .theme4 .sequence .step:nth-of-type(5) { grid-area: 2/6/3/8; } :where(.pml-research) .theme4 .sequence .step:nth-of-type(6) { grid-area: 2/4/3/6; } :where(.pml-research) .theme4 .sequence .step:nth-of-type(7) { grid-area: 2/2/3/4; } :where(.pml-research) .topicpage.theme4 .frameTitle { font-size: clamp(14px, 1.11vw, 17px); } }

@media (min-width: 721px) and (max-width: 1023px), (min-width: 721px) and (max-height: 790px) { :where(.pml-research) .topicpage { width: 94%; --gap: 29px; } :where(.pml-research) .topicpage .frameTitle { gap: 6px; font-size: 15px; } :where(.pml-research) .topicpage .ord { font-size: 13px; padding-right: 6px; } :where(.pml-research) .topicpage .words h1 { font-size: clamp(26px, 2.18vw, 31px); } :where(.pml-research) .topicpage .enlarge { display: none; } :where(.pml-research) .topicpage .sequence { row-gap: 28px; margin-top: 17px; } :where(.pml-research) .topicpage.theme4 .sequence { margin-top: 34px; row-gap: 33px; } }

@media (min-width: 721px) and (max-width: 767px) { :where(.pml-research) .topicpage { padding-top: 142px; } }

@media (max-width: 720px) { :where(.pml-research) .topicpage { width: 92%; max-width: 580px; padding-top: 144px; --phone-width: clamp(306px, calc(93svh - 388px), 485px); } :where(.pml-research) .topicpage .words h1 { font-size: clamp(23px, 6.1vw, 30px); margin-top: 9px; line-height: 1.14; } :where(.pml-research) .topicpage .sequence { width: min(100%, var(--phone-width)); margin: 19px auto 24px; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 23px clamp(19px, 4.9vw, 28px); } :where(.pml-research) .topicpage .sequence .step:nth-of-type(n) { grid-column: auto; width: 100%; justify-self: stretch; } :where(.pml-research) .topicpage .sequence .step:nth-of-type(3) { grid-area: 2/2; } :where(.pml-research) .topicpage .sequence .step:nth-of-type(4) { grid-area: 2/1; } :where(.pml-research) .topicpage.theme2 .sequence .step:nth-of-type(5) { grid-area: 3/1/4/3; } :where(.pml-research) .topicpage.theme4 .sequence { width: min(100%, clamp(296px, calc(78svh - 330px), 470px)); row-gap: 22px; } :where(.pml-research) .topicpage.theme4 .sequence .step:nth-of-type(3) { grid-area: 2/1; } :where(.pml-research) .topicpage.theme4 .sequence .step:nth-of-type(4) { grid-area: 2/2; } :where(.pml-research) .topicpage.theme4 .sequence .step:nth-of-type(5) { grid-area: 3/1/4/3; width: 47%; justify-self: center; } :where(.pml-research) .topicpage.theme4 .sequence .step:nth-of-type(6) { grid-area: 4/2; } :where(.pml-research) .topicpage.theme4 .sequence .step:nth-of-type(7) { grid-area: 4/1; } :where(.pml-research) .topicpage.theme2 .sequence { width: min(100%, clamp(294px, calc(78svh - 290px), 460px)); } :where(.pml-research) .topicpage .openFrame, :where(.pml-research) .topicpage .step .shot { border-radius: 9px; } :where(.pml-research) .topicpage .frameTitle { gap: 5px; margin-top: 6px; font-size: clamp(13px, 3.5vw, 16px); line-height: 1.16; align-items: baseline; min-height: 0; } :where(.pml-research) .topicpage .cap { letter-spacing: -0.02em; text-wrap: pretty; overflow-wrap: normal; } :where(.pml-research) .topicpage .ord { font-size: 11.5px; padding-right: 4px; align-self: baseline; border: 0; } :where(.pml-research) .topicpage .enlarge { display: none; } :where(.pml-research) .topicpage .backlink { font-size: 14px; gap: 3px; } :where(.pml-research) .topicpage .motion-buttons { gap: 5px; } :where(.pml-research) .topicpage .showAll { font-size: 14px; min-height: 36px; padding: 0 10px; } :where(.pml-research) .topicpage .motion-buttons button:not(.showAll) { width: 36px; height: 36px; } :where(.pml-research) .topicpage .words p { font-size: 16px; } :where(.pml-research) .topicpage .explanation .reading { font-size: 16px; } :where(.pml-research) .topicpage .readNav { gap: 7px; } :where(.pml-research) .reader .pager { gap: 7px; } :where(.pml-research) .topicpage .reader button { min-height: 39px; } :where(.pml-research) .topicpage .reader { margin-top: 15px; } :where(.pml-research) .topicpage .motion-buttons .showAll svg { display: none; } }

@media (max-width: 357px) { :where(.pml-research) .topicpage .cap { font-size: 12.5px; } :where(.pml-research) .topicpage .ord { font-size: 11px; padding-right: 0; } :where(.pml-research) .topicpage .frameTitle { gap: 4px; } }

@media (min-width: 721px) { :where(.pml-research) .topicpage.theme2 { --board: clamp(604px, calc(166svh - 548px), 846px); } :where(.pml-research) .theme2 .step:nth-of-type(5) .frameTitle .enlarge { display: grid; } :where(.pml-research) .topicpage.theme2 .step:nth-of-type(5) .openFrame { max-width: 100%; } }

@media (max-width: 720px) { :where(.pml-research) .topicpage .sequence { margin-top: 16px; } :where(.pml-research) .topicpage.theme4 .sequence { width: min(100%, clamp(295px, calc(82svh - 360px), 462px)); row-gap: 19px; } :where(.pml-research) .topicpage.theme2 .sequence { width: min(100%, clamp(291px, calc(80svh - 355px), 462px)); row-gap: 21px; } :where(.pml-research) .topicpage .sequence .step .enlarge { display: grid; min-width: 12px; min-height: 12px; align-self: flex-start; margin-top: 2px; } :where(.pml-research) .topicpage .sequence .step .enlarge svg { width: 12px; height: 12px; } :where(.pml-research) .topicpage .sequence .step .ord { padding-right: 0; letter-spacing: -0.035em; } :where(.pml-research) .topicpage .sequence .step .frameTitle { gap: 4px; line-height: 1.12; } :where(.pml-research) .topicpage .cap { font-size: clamp(13px, 3.4vw, 16px); } :where(.pml-research) .topicpage.theme4 .sequence .step:nth-of-type(5) { justify-self: center; width: 87%; } :where(.pml-research) .topicpage.theme4 .sequence .step:nth-of-type(5) .openFrame { display: flex; align-items: center; gap: 10px; } :where(.pml-research) .topicpage.theme4 .sequence .step:nth-of-type(5) .shot { width: 54%; flex: none; } :where(.pml-research) .topicpage.theme4 .sequence .step:nth-of-type(5) .frameTitle { display: grid; grid-template-columns: 1fr auto; margin: 0; } :where(.pml-research) .topicpage.theme4 .sequence .step:nth-of-type(5) .cap { grid-column: 1/-1; } :where(.pml-research) .topicpage.theme4 .sequence .step:nth-of-type(5) .enlarge { grid-row: 1; grid-column: 2; align-self: center; } :where(.pml-research) .topicpage.theme2 .sequence .step:nth-of-type(5) .frameTitle { margin-top: 5px; } }

@media (max-width: 372px) { :where(.pml-research) .topicpage .sequence .step .enlarge { display: none; } :where(.pml-research) .topicpage .cap { font-size: 12.75px; } }

@media (max-width: 720px) and (max-height: 810px) { :where(.pml-research) .topicpage .sequence { margin-top: 12px; row-gap: 19px; } :where(.pml-research) .topicpage .words h1 { font-size: 22px; } }

@media (max-width: 720px) and (min-height: 810px) { :where(.pml-research) .topicpage.theme2 .sequence .step:nth-of-type(5) .shot { border-radius: 11px; } }

.pml-research .sequence { position: relative; isolation: isolate; transition: opacity 0.35s; }
.pml-research .step { background: none; }
.pml-research .step:after { display: none; }
.pml-research .reader .reading { white-space: pre-line; }
.pml-research .viewport .loading-media { inset: 0; display: grid; place-items: center; background: #050915; color: #bfdef4; font-size: 16px; pointer-events: none; animation: pmlBuffer 0.3s step-end; }
@keyframes pmlBuffer { from { opacity: 0; } to { opacity: 1; } }
.pml-research .step .shot video { pointer-events: none; }
.pml-research .step .shot img { height: 100%; }
.pml-research .frameTitle .ord { flex-shrink: 0; }
.pml-research .navline .motion-buttons button { flex-shrink: 0; }

@media (max-width: 360px) { body:has(.pml-research) > header .group { gap: 6px; } body:has(.pml-research) > header .group img { width: 35px; } body:has(.pml-research) > header .group p { font-size: 9px; } body:has(.pml-research) > header .group h1 { font-size: 21px; } }

/* =========================================
   RESEARCH PAGE — READABILITY IMPROVEMENTS
   ========================================= */


/* 1. Remove the temporary white outline */

.pml-research main.topicpage:focus {
  outline: none;
}


/* 2. Introduction and four topic descriptions */

.pml-research .intro p,
.pml-research .topicpage .words p {
  font-size: clamp(20px, 1.35vw, 24px);
  line-height: 1.65;
}


/* 3. Software names and hyperlinks */

.pml-research .software a {
  font-size: clamp(18px, 1.15vw, 21px);
  padding: 8px 17px;
}

.pml-research .software > div {
  gap: 14px;
}


/* 4. Tools heading */

.pml-research .software h3 {
  font-size: clamp(26px, 1.5vw, 29px);
  margin-bottom: 20px;
}


/* 5. Space between animations and description */

.pml-research .topicpage .sequence {
  margin-bottom: clamp(48px, 3.5vw, 72px);
}


/* 6. Space between description and Tools */

.pml-research .topicpage .software {
  margin-top: 40px;
}


/* 7. Wider layout for large desktop monitors */

@media (min-width: 1500px) {

  .pml-research .intro,
  .pml-research .topicpage {
    max-width: 1360px;
  }

  .pml-research .intro p,
  .pml-research .topicpage .words p,
  .pml-research .topicpage .software {
    max-width: 1320px;
    margin-inline: auto;
  }

}


/* 8. Mobile and smaller screens */

@media (max-width: 767px) {

  .pml-research .intro p,
  .pml-research .topicpage .words p {
    font-size: 18px;
    line-height: 1.6;
  }

  .pml-research .software a {
    font-size: 17px;
    padding: 7px 13px;
  }

  .pml-research .software > div {
    gap: 10px;
  }

  .pml-research .software h3 {
    font-size: 23px;
    margin-bottom: 15px;
  }

  .pml-research .topicpage .sequence {
    margin-bottom: 36px;
  }

  .pml-research .topicpage .software {
    margin-top: 28px;
  }

}

`;
