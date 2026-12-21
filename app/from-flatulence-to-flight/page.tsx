import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { readContent } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import "@/app/iss-water-recycling/water.css";

export const metadata: Metadata = pageMeta({
  title: "From Flatulence to Flight: Could Human Methane Fuel the Next Generation of Starships?",
  description:
    "A fictional science-humor investigation into whether human-produced methane could theoretically fuel SpaceX's Starship—and how many millennia it would take.",
  path: "/from-flatulence-to-flight",
  image: "/images/from-flatulence-to-flight-hero.jpg",
});

export default async function FromFlatulenceToFlightPage() {
  const content = await readContent();

  return (
    <main className="page-shell water-page">
      <PublicHeader
        eyebrow="Space Exploration & Alternative Propulsion"
        title="From Flatulence to Flight"
        links={content.site.nav}
      />

      <section className="water-hero">
        <Image
          src="/images/from-flatulence-to-flight-hero.jpg"
          alt="Satirical NASA Research Blog illustration: From Flatulence to Flight — Could Human Methane Fuel the Next Generation of Starships?"
          fill
          priority
          sizes="(max-width: 760px) 100vw, 1400px"
        />
        <div className="water-hero-copy">
          <span className="water-kicker">SATIRE RESEARCH BRIEF / CH₄-001</span>
          <h2>
            From Flatulence
            <br />
            to Flight.
          </h2>
          <p>
            What if the future of space exploration was hiding in our digestive
            systems?
          </p>
          <a href="#science" className="button">
            Inspect the propulsion math ↓
          </a>
        </div>
        <div className="water-readout">
          <span>ESTIMATED COLLECTION TIME</span>
          <strong>
            694<small>k yrs</small>
          </strong>
          <p>
            6-person crew • 1 L/day each
            <br />
            Fictional satire • Not an actual NASA program
          </p>
        </div>
        <small className="water-credit">
          Fictional science-humor article • NASA has not announced a
          human-flatulence rocket fuel program
        </small>
      </section>

      <nav className="water-nav" aria-label="Article sections">
        <a href="#science">The Science</a>
        <a href="#supply">Fuel Supply</a>
        <a href="#starship">Starship Math</a>
        <a href="#future">Closed-Loop Future</a>
        <a href="#conclusion">One Giant Leap</a>
      </nav>

      <section className="water-section water-light" id="science">
        <span className="water-kicker">
          01 / THE SCIENCE OF HUMAN METHANE
        </span>
        <h2>
          Chemically,
          <br />
          it&apos;s the same fuel.
        </h2>
        <div className="water-columns">
          <p>
            As humanity continues to explore alternative fuel sources for
            deep-space missions, an unusual question presents itself: Could
            human-produced methane theoretically help fuel a spacecraft like
            SpaceX&apos;s Starship?{" "}
            <strong>The answer is surprisingly simple: Yes.</strong>
          </p>
          <div>
            <p>
              Certain microorganisms living in the human digestive tract,
              particularly <em>Methanobrevibacter smithii</em>, naturally
              produce methane as part of their metabolic processes. Methane
              (CH<sub>4</sub>) is already an important component of modern
              rocket propulsion—SpaceX&apos;s Starship uses liquid methane
              combined with liquid oxygen to power its Raptor engines.
            </p>
          </div>
        </div>
        <blockquote>
          The methane molecule doesn&apos;t care whether it originated in a
          natural gas reservoir, a laboratory bioreactor, or the digestive tract
          of a particularly productive human.
        </blockquote>
      </section>

      <section className="water-section" id="supply">
        <span className="water-kicker">
          02 / CALCULATING THE HUMAN FUEL SUPPLY
        </span>
        <h2>
          Six exceptionally
          <br />
          methane-productive individuals.
        </h2>
        <p>
          Let&apos;s imagine a hypothetical team of six exceptionally
          methane-productive individuals. Assuming each person produces
          approximately one liter of methane per day, the team&apos;s annual
          production would be:
        </p>

        <div className="water-comparison">
          <article>
            <span>DAILY PRODUCTION</span>
            <strong>6 L</strong>
            <p>combined team output per day</p>
          </article>
          <article>
            <span>ANNUAL PRODUCTION</span>
            <strong>2,190 L</strong>
            <p>total gaseous methane per year</p>
          </article>
          <article>
            <span>ANNUAL METHANE MASS</span>
            <strong>~1.44 kg</strong>
            <p>enough to demonstrate the concept</p>
          </article>
        </div>

        <p>
          This is enough methane to demonstrate the concept, but nowhere near
          enough to power a launch vehicle.
        </p>
      </section>

      <section className="water-section water-light" id="starship">
        <span className="water-kicker">03 / COULD WE FUEL A STARSHIP?</span>
        <h2>
          Significant scaling
          <br />
          would be required.
        </h2>
        <p>
          A fully fueled Starship and Super Heavy launch system requires
          approximately <strong>5,250 metric tons</strong> of propellant,
          including roughly <strong>1,000 metric tons of methane</strong>.
        </p>
        <div className="water-note">
          <strong>694,000 years to liftoff.</strong>
          <p>
            At the estimated production rate of our six-person team (1.44 kg per
            year), it would take approximately <strong>694,000 years</strong> to
            collect enough methane for a single Starship&apos;s methane
            requirements. Clearly, this approach would require some significant
            scaling.
          </p>
        </div>
      </section>

      <section className="water-section" id="future">
        <span className="water-kicker">
          04 / THE FUTURE OF HUMAN-POWERED SPACE EXPLORATION
        </span>
        <h2>
          Closed-loop life support
          <br />
          is no joke.
        </h2>
        <p>
          While collecting methane directly from humans is unlikely to become a
          practical aerospace fuel strategy, the underlying science has
          legitimate applications.
        </p>
        <div className="water-benefits">
          <article>
            <span>01</span>
            <h3>Biogas &amp; Microbial Engineering</h3>
            <p>
              Biogas production, microbial engineering, waste-to-energy systems,
              and biological methane recovery are all areas of active
              scientific interest.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Waste-to-Resource Habitats</h3>
            <p>
              Future space habitats could use engineered microbial systems to
              convert organic waste into usable resources.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Long-Duration Missions</h3>
            <p>
              Biological recovery contributes to closed-loop life-support
              systems essential for sustainable deep-space exploration.
            </p>
          </article>
        </div>
      </section>

      <section className="water-section water-amber" id="conclusion">
        <span className="water-kicker">ONE GIANT LEAP FOR FLATULENCE</span>
        <h2>
          The next frontier might just be a little more gaseous than we
          expected.
        </h2>
        <p>
          Humanity has spent decades searching for innovative ways to power
          spacecraft. We&apos;ve explored hydrogen, methane, nuclear propulsion,
          and advanced electric propulsion systems. But perhaps we overlooked
          one of the most readily available biological methane sources on Earth.
        </p>
        <p>
          The technology might not be ready for the launchpad, but the concept
          is technically sound.
        </p>
        <p>
          <em>
            Disclaimer: This is a fictional science-humor article. NASA has not
            announced a human-flatulence rocket fuel program.
          </em>
        </p>
        <Link href="/iss-water-recycling" className="button">
          Read about real closed-loop life support →
        </Link>
      </section>

      <PublicFooter
        title="NASA Employees"
        text="Independent stories—and occasional aerospace satire—about the engineering that keeps humanity exploring."
      />
    </main>
  );
}
