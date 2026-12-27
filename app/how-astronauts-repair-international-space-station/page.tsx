import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { readContent } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import "./maintenance.css";

const familiarization =
  "https://ntrs.nasa.gov/citations/20250005232";
const familiarizationPdf =
  "https://ntrs.nasa.gov/api/citations/20250005232/downloads/International%20Space%20Station%20Familiarization.pdf";
const outpostPdf =
  "https://www.nasa.gov/wp-content/uploads/2018/04/iss-operating_an_outpost-tagged.pdf";
const maintenanceProcess =
  "https://ntrs.nasa.gov/citations/19970009777";
const maintenanceProcessPdf =
  "https://ntrs.nasa.gov/api/citations/19970009763/downloads/19970009763.pdf";
const loopB =
  "https://www.nasa.gov/blogs/spacestation/2026/12/21/nasa-troubleshooting-space-station-thermal-system-issue/";
const eva102 =
  "https://www.nasa.gov/blogs/spacestation/2026/12/24/astronauts-complete-first-spacewalk-for-thermal-repairs/";
const eva103 =
  "https://www.nasa.gov/blogs/spacestation/2026/12/27/second-spacewalk-begins-to-replace-failed-pump-module/";
const eva103Go =
  "https://www.nasa.gov/blogs/spacestation/2026/12/26/nasa-go-for-us-spacewalk-103-to-replace-pump-module/";
const eclss =
  "https://www.nasa.gov/reference/environmental-control-and-life-support-systems-eclss/";

export const metadata: Metadata = pageMeta({
  title: "How Astronauts Repair the International Space Station | NASA Maintenance Manuals",
  description:
    "How does NASA repair the International Space Station? Explore astronaut maintenance manuals, orbital replacement units, spacewalk repairs, and the engineering behind keeping the ISS operational.",
  path: "/how-astronauts-repair-international-space-station",
  image: "/images/iss-maintenance-hero.jpg",
});

const timeline = [
  {
    date: "Dec. 21, 2026",
    title: "Loop B shuts down",
    text: "NASA reported that one of the station’s two external ammonia cooling loops stopped circulating. Loop A kept operating, and flight controllers powered down nonessential equipment.",
  },
  {
    date: "Dec. 24, 2026",
    title: "First replacement spacewalk",
    text: "Anil Menon and Joshua Kutryk removed two of four ammonia fluid lines from the failed pump module. A stuck spool positioning device blocked the remaining disconnects.",
  },
  {
    date: "Dec. 25–26, 2026",
    title: "New procedures from the ground",
    text: "Engineers used crew photos and hardware knowledge to write additional steps for freeing the stuck fluid line, including possible disassembly of the bail handle.",
  },
  {
    date: "Dec. 27, 2026",
    title: "Second spacewalk",
    text: "Anil Menon and Joshua Kutryk began U.S. Spacewalk 103 at 7:14 a.m. EST to finish disconnecting the failed pump, stow it, and install a spare if time allowed.",
  },
] as const;

const procedureSteps = [
  ["01", "Tools and spares", "The procedure lists every tool, spare part, and aid required before work begins."],
  ["02", "Safing", "Crews remove electrical power, pressure, or other hazards from the maintenance site."],
  ["03", "Access", "Panels, racks, insulation, or restraints are moved so the failed unit can be reached."],
  ["04", "Remove", "The old orbital replacement unit comes off in a planned sequence."],
  ["05", "Replace", "The spare unit is installed, aligned, and secured."],
  ["06", "Check-out", "Power and function are restored so the new hardware can be verified."],
  ["07", "Close-out", "Access panels and protective covers go back into place."],
  ["08", "Stow and record", "Tools, the failed unit, and maintenance records are secured."],
] as const;

const systems = [
  {
    title: "Thermal control",
    text: "Internal water loops collect heat from electronics and crew activity. External ammonia loops carry that heat to radiators. A failed pump module can force a spacewalk.",
  },
  {
    title: "Electrical power",
    text: "Solar arrays, batteries, converters, and distribution hardware keep the station alive. Many of those boxes are designed as replaceable units.",
  },
  {
    title: "Life support",
    text: "The Environmental Control and Life Support System manages atmosphere, carbon dioxide removal, filtration, oxygen generation, and water recovery.",
  },
  {
    title: "Communications and navigation",
    text: "Radios, antennas, computers, and guidance hardware keep the crew connected to Mission Control and keep the station oriented in orbit.",
  },
] as const;

export default async function IssMaintenancePage() {
  const content = await readContent();

  return (
    <main className="page-shell maint-page">
      <PublicHeader
        eyebrow="ISS Maintenance / Spacewalk Repairs"
        title="How Astronauts Fix the Station"
        links={content.site.nav}
      />

      <section className="maint-hero">
        <Image
          src="/images/iss-maintenance-hero.jpg"
          alt="NASA astronaut Anil Menon translating along the International Space Station during the December 24, 2026 spacewalk to begin replacing a failed cooling pump"
          fill
          priority
          sizes="(max-width: 760px) 100vw, 1400px"
        />
        <div className="maint-hero-copy">
          <span className="maint-kicker">Orbital maintenance file / ISS-OOM</span>
          <h2>
            How astronauts fix
            <br />
            the space station.
          </h2>
          <p>
            From replacing coolant pumps during spacewalks to troubleshooting life-support
            systems, astronauts work from a vast library of NASA procedures, checklists, and
            contingency plans.
          </p>
          <div className="maint-hero__actions">
            <a href="#example" className="button button--primary">
              See a pump repair
            </a>
            <a href="#manuals" className="button button--ghost">
              Open the NASA manuals
            </a>
          </div>
        </div>
        <figure className="maint-hero-book">
          <Image
            src="/images/iss-eva-cuff-checklist-procedure.jpg"
            alt="Close-up of the printed EVA cuff checklist on an astronaut’s wrist during U.S. Spacewalk 103"
            width={1024}
            height={703}
            priority
            sizes="(max-width: 980px) 92vw, 520px"
          />
          <figcaption>
            The spacewalk guidebook: the cuff checklist from{" "}
            <a href="#checklist">U.S. Spacewalk 103</a>, December 27, 2026.
          </figcaption>
        </figure>
        <small className="maint-credit">
          NASA photo: Anil Menon during U.S. Spacewalk 102, December 24, 2026. Checklist still: NASA TV.
        </small>
      </section>

      <nav className="maint-nav" aria-label="Article sections">
        <a href="#example">A pump repair</a>
        <a href="#orus">Replaceable hardware</a>
        <a href="#procedures">How procedures work</a>
        <a href="#checklist">Spacewalk checklist</a>
        <a href="#unexpected">Unexpected problems</a>
        <a href="#systems">Systems to maintain</a>
        <a href="#manuals">Public manuals</a>
        <a href="#future">Future spacecraft</a>
        <a href="#sources">Sources</a>
      </nav>

      <section className="maint-section maint-light" id="example">
        <span className="maint-kicker">01 / A worked repair example</span>
        <h2>
          A December 2026 cooling-pump
          <br />
          repair shows the system at work.
        </h2>
        <aside className="maint-readout maint-readout--inline">
          <span>External cooling loops</span>
          <strong>2</strong>
          <p>
            Loop A and Loop B circulate ammonia to radiators. Spare pump modules are prepositioned
            on orbit.
          </p>
        </aside>
        <div className="maint-columns">
          <p className="maint-lead">
            On December 21, 2026, International Space Station cooling Loop B shut down
            unexpectedly. NASA reported that the crew remained safe, and Loop A continued operating
            while ground teams evaluated the failed pump module on the port truss.
          </p>
          <div>
            <p>
              NASA then planned a series of U.S. spacewalks to replace that pump with a spare
              already aboard the station. The first spacewalk removed part of the ammonia plumbing.
              A stuck alignment clamp stopped the crew from finishing the disconnect, so engineers
              on the ground wrote new procedures for the next excursion.
            </p>
            <p className="maint-source">
              Sources:{" "}
              <a href={loopB}>NASA Loop B troubleshooting update</a>
              {" · "}
              <a href={eva102}>NASA U.S. Spacewalk 102 summary</a>
              {" · "}
              <a href={eva103Go}>NASA go for U.S. Spacewalk 103</a>
            </p>
          </div>
        </div>
        <ol className="maint-timeline">
          {timeline.map((item) => (
            <li key={item.date}>
              <span>{item.date}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        <div className="maint-note">
          <strong>A dated example of station maintenance.</strong>
          <p>
            The December 2026 Loop B repair shows how NASA isolates a failed unit, sends the crew
            outside with a procedure, and rewrites that procedure when hardware sticks. The dates
            above follow NASA’s public{" "}
            <a href={eva103}>space station updates</a> from that week. This independent article
            describes the maintenance system itself.
          </p>
        </div>
      </section>

      <section className="maint-section" id="orus">
        <span className="maint-kicker">02 / A spacecraft designed to be repaired</span>
        <h2>
          Most station repairs start
          <br />
          with a replaceable unit.
        </h2>
        <p className="maint-lead">
          The International Space Station was built with the expectation that hardware would wear
          out, fail, or need replacement. NASA’s training documentation describes the core U.S.
          approach as removing a defective Orbital Replacement Unit, or ORU, and installing a spare.
        </p>
        <p>
          That modular design lets astronauts swap complicated assemblies without rebuilding the
          machine bolt by bolt in orbit. Failed hardware can later return to Earth for inspection,
          refurbishment, or engineering analysis. NASA’s familiarization manual also notes that
          some in-place repairs happen when time or spare availability makes a full swap impossible.
        </p>
        <ul className="maint-oru-list">
          <li>Coolant pumps and thermal-control equipment</li>
          <li>Electrical converters and distribution hardware</li>
          <li>Batteries and power-management equipment</li>
          <li>Communications hardware</li>
          <li>Life-support equipment</li>
          <li>Water-processing components</li>
          <li>Environmental-control system hardware</li>
          <li>Robotics, cameras, and external utility hardware</li>
        </ul>
        <figure className="maint-figure">
          <Image
            src="/images/iss-maintenance-pump-oru.jpg"
            alt="NASA astronaut Ron Garan carrying a station pump module while secured to Canadarm2 during a 2011 spacewalk"
            width={2000}
            height={1331}
            sizes="(max-width: 760px) 100vw, 1200px"
          />
          <figcaption>
            NASA astronaut Ron Garan transfers a pump module during a July 12, 2011 spacewalk.
            External cooling hardware is treated as a replaceable orbital unit. Photo: NASA.
          </figcaption>
        </figure>
        <p className="maint-source">
          Source:{" "}
          <a href={familiarizationPdf}>
            International Space Station Familiarization, Section 12, On-Orbit Maintenance
          </a>
        </p>
      </section>

      <section className="maint-section maint-light" id="procedures">
        <span className="maint-kicker">03 / How astronauts know what to do</span>
        <h2>
          Training builds the skill.
          <br />
          Procedures carry the details.
        </h2>
        <div className="maint-columns">
          <p>
            Astronauts receive extensive maintenance training, then use technical documentation
            during the work itself. NASA’s ISS familiarization manual states that crew time cannot
            cover every possible repair, so training emphasizes basic skills plus selected routine
            and critical procedures.
          </p>
          <p>
            NASA’s book <em>The International Space Station: Operating an Outpost in the New
            Frontier</em> explains that maintenance procedures are reviewed and, whenever possible,
            tested on mock-ups or flight-like hardware before the crew performs them. Controllers
            check that the listed tools are correct and that access paths are workable.
          </p>
        </div>
        <p>
          The familiarization manual lists eight basic elements in most ISS core maintenance
          procedures:
        </p>
        <ol className="maint-steps">
          {procedureSteps.map(([num, title, text]) => (
            <li key={num}>
              <span>{num}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p>
          Spacewalk procedures add another layer: tethers, glove-compatible tools, body restraints,
          suit consumables, and the six-hour limit of a typical EVA. Even a straightforward swap
          becomes a choreography of people, hardware, and the robotic arm.
        </p>
        <div id="checklist">
          <h3>The checklist rides on the suit.</h3>
          <p>
            On U.S. Spacewalk 103 on December 27, 2026, NASA helmet-camera views showed CSA
            astronaut Joshua Kutryk working the failed pump module with a printed cuff checklist
            strapped to his suit. That wrist booklet is the spacewalk version of the
            maintenance manual: numbered steps, diagrams, connector labels, and cautions the crew
            can read through a visor while Mission Control follows the same procedure on the ground.
          </p>
          <figure className="maint-figure">
            <Image
              src="/images/iss-eva-pump-module-checklist.jpg"
              alt="Helmet-camera view of an insulated pump module labeled PUMP MODULE-0003, with a printed EVA cuff checklist visible on the astronaut’s wrist"
              width={1024}
              height={577}
              sizes="(max-width: 760px) 100vw, 1200px"
            />
            <figcaption>
              NASA TV still from U.S. Spacewalk 103: the failed cooling hardware sits under labeled
              thermal covers while the cuff checklist stays in the astronaut’s field of view.
            </figcaption>
          </figure>
          <figure className="maint-figure">
            <Image
              src="/images/iss-eva-pistol-grip-checklist.jpg"
              alt="Astronaut holding a pistol grip tool beside a pump module, with the EVA cuff checklist open on the other wrist"
              width={1024}
              height={570}
              sizes="(max-width: 760px) 100vw, 1200px"
            />
            <figcaption>
              The pistol grip tool and the wrist checklist travel together. Spacewalk tools are
              built for pressurized gloves; the procedure tells the crew which fastener, connector,
              and torque comes next.
            </figcaption>
          </figure>
          <div className="maint-gallery">
            <figure>
              <Image
                src="/images/iss-eva-kutryk-helmet-worksite.jpg"
                alt="Joshua Kutryk helmet camera looking into the pump-module worksite, with the cuff checklist visible at left"
                width={1024}
                height={605}
                sizes="(max-width: 760px) 100vw, 600px"
              />
              <figcaption>Kutryk’s helmet camera on the pump-module worksite.</figcaption>
            </figure>
            <figure>
              <Image
                src="/images/iss-eva-kutryk-checklist-rail.jpg"
                alt="Joshua Kutryk holding a handrail while the open cuff checklist hangs from his left wrist"
                width={1024}
                height={589}
                sizes="(max-width: 760px) 100vw, 600px"
              />
              <figcaption>The checklist stays tethered to the suit during translation and repair.</figcaption>
            </figure>
            <figure>
              <Image
                src="/images/iss-eva-cuff-checklist-diagram.jpg"
                alt="Joshua Kutryk helmet camera view of an open EVA cuff checklist beside a station handrail"
                width={1024}
                height={535}
                sizes="(max-width: 760px) 100vw, 600px"
              />
              <figcaption>The wrist checklist stays in view while Kutryk works the handrail.</figcaption>
            </figure>
            <figure>
              <Image
                src="/images/iss-eva-cuff-checklist-steps.jpg"
                alt="Joshua Kutryk holding an open EVA cuff checklist at the pump-module worksite"
                width={1024}
                height={536}
                sizes="(max-width: 760px) 100vw, 600px"
              />
              <figcaption>Printed checklist pages stay open at the repair site.</figcaption>
            </figure>
            <figure>
              <Image
                src="/images/iss-eva-cuff-checklist-closeup.jpg"
                alt="Close-up of printed EVA cuff checklist pages on an astronaut’s wrist"
                width={1024}
                height={730}
                sizes="(max-width: 760px) 100vw, 600px"
              />
              <figcaption>Close-up of the printed wrist booklet, including numbered procedure steps.</figcaption>
            </figure>
            <figure>
              <Image
                src="/images/iss-eva-cuff-checklist-procedure.jpg"
                alt="Another close-up of the EVA cuff checklist pages against station handrails labeled 8789 and 8790"
                width={1024}
                height={703}
                sizes="(max-width: 760px) 100vw, 600px"
              />
              <figcaption>Handrail labels and checklist pages give the crew a shared map of the worksite.</figcaption>
            </figure>
          </div>
          <p className="maint-source">
            Images: NASA TV / helmet-camera stills from U.S. Spacewalk 103, December 27, 2026.
          </p>
        </div>
        <div className="maint-cards">
          <article>
            <span className="maint-kicker">IVA</span>
            <h3>Inside the station</h3>
            <p>
              Intravehicular maintenance covers filters, computers, life-support racks, and other
              hardware the crew can reach in shirtsleeves.
            </p>
          </article>
          <article>
            <span className="maint-kicker">EVA</span>
            <h3>Outside in a spacesuit</h3>
            <p>
              Extravehicular maintenance uses specialized tools, translation aids, and carefully
              sequenced procedures in vacuum.
            </p>
          </article>
          <article>
            <span className="maint-kicker">EVR</span>
            <h3>Robotics first when possible</h3>
            <p>
              The station robotic arm can move hardware or position a spacewalker. NASA prefers
              robotics alone when the task can be done without exposing the crew.
            </p>
          </article>
          <article>
            <span className="maint-kicker">Mission Control</span>
            <h3>Ground support in real time</h3>
            <p>
              Mission Control, system specialists, and engineering rooms watch telemetry, talk the
              crew through steps, and rewrite procedures when hardware behaves unexpectedly.
            </p>
          </article>
        </div>
        <blockquote>
          Behind nearly every spacewalk repair is a procedure, a spare, a tool list, and a ground
          team ready to adapt the plan.
        </blockquote>
      </section>

      <section className="maint-section" id="unexpected">
        <span className="maint-kicker">04 / When the planned step does not work</span>
        <h2>
          Unexpected failures get
          <br />
          new instructions in real time.
        </h2>
        <p className="maint-lead">
          NASA’s familiarization manual is explicit on this point: failures occur for which no
          predefined maintenance procedure exists. In those cases, the necessary procedures are
          written in real time.
        </p>
        <p>
          The December 2026 pump campaign is one example. After the Christmas Eve spacewalk,
          NASA reported that a stuck spool positioning device, a clamp that keeps a fluid connector
          aligned, blocked removal of a remaining ammonia line. Ground teams used crew reports and
          photos to develop additional steps, including possible disassembly of the bail handle on
          that connector, before the next spacewalk.
        </p>
        <figure className="maint-figure maint-figure--portrait">
          <Image
            src="/images/iss-maintenance-pump-eva.jpg"
            alt="NASA astronaut Rick Mastracchio working outside the International Space Station during a December 2013 spacewalk to troubleshoot a faulty coolant pump"
            width={1063}
            height={1600}
            sizes="(max-width: 760px) 100vw, 720px"
          />
          <figcaption>
            NASA astronaut Rick Mastracchio during a December 21, 2013 spacewalk to troubleshoot a
            faulty coolant pump. Pump-module repairs have required multi-day EVA campaigns before.
            Photo: NASA.
          </figcaption>
        </figure>
        <p>
          NASA’s operating history already includes similar thermal recoveries. The agency’s ISS
          operations book describes pump-module failures in August 2010 and December 2013 that cut
          off half the station’s external cooling and required emergency spacewalks. Those events
          trained the same playbook now in use: stabilize the station on the remaining loop, confirm
          the failed unit, prepare spare hardware, and send the crew outside with a procedure that
          can still change as the work unfolds.
        </p>
        <p className="maint-source">
          Sources:{" "}
          <a href={eva102}>NASA, December 24, 2026</a>
          {" · "}
          <a href={eva103Go}>NASA, December 26, 2026</a>
          {" · "}
          <a href={outpostPdf}>Operating an Outpost in the New Frontier</a>
        </p>
      </section>

      <section className="maint-section maint-light" id="systems">
        <span className="maint-kicker">05 / A permanently occupied spacecraft</span>
        <h2>
          Hundreds of systems
          <br />
          share one maintenance culture.
        </h2>
        <p>
          The station is a laboratory, power plant, communications hub, and life-support facility
          in one vehicle. Maintenance covers hardware the crew can see inside the modules and
          hardware mounted on the truss in vacuum.
        </p>
        <div className="maint-systems">
          {systems.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <p>
          NASA describes three broad kinds of in-flight maintenance: preventive work such as
          cleaning and inspection, corrective work to restore failed hardware, and diagnostic work
          when the failed part is not yet obvious. Contingency maintenance restores a function that
          crew safety or vehicle integrity cannot wait on.
        </p>
        <p className="maint-source">
          Related NASA references:{" "}
          <a href={eclss}>Environmental Control and Life Support Systems</a>
          {" · "}
          <a href="/iss-water-recycling">ISS water recycling on this site</a>
        </p>
      </section>

      <section className="maint-section" id="manuals">
        <span className="maint-kicker">06 / What the public can actually read</span>
        <h2>
          NASA publishes the philosophy.
          <br />
          Flight procedures live in a larger library.
        </h2>
        <p className="maint-lead">
          There is no single public binder titled “ISS Repair Manual, Complete Edition.” NASA has
          released training manuals, operations books, logistics papers, and system descriptions
          that explain how maintenance is planned and executed. Flight procedures used by the crew
          and Mission Control remain operational documents.
        </p>
        <div className="maint-docs">
          <a href={familiarizationPdf}>
            <span>Training manual · 1998</span>
            <strong>International Space Station Familiarization</strong>
            <p>
              A Space Flight Training Division manual with a full chapter on on-orbit maintenance:
              philosophy, IVA/EVA/EVR methods, ORU levels, tools, spares, procedures, and training.
              NASA notes that it is training material and should not be used as operational data.
            </p>
          </a>
          <a href={outpostPdf}>
            <span>NASA operations book</span>
            <strong>Operating an Outpost in the New Frontier</strong>
            <p>
              A detailed public account of how flight controllers plan work, develop and test
              maintenance procedures, and recover from major anomalies, including cooling-pump
              failures.
            </p>
          </a>
          <a href={maintenanceProcessPdf}>
            <span>Logistics symposium paper · 1995</span>
            <strong>ISS End-to-End On-Orbit Maintenance Process</strong>
            <p>
              Kenneth Zingrebe’s process-flow paper describes how a declared failure becomes a
              scheduled repair: isolation, task type, procedures, spares, tools, crew time, and
              planning. It appears in NASA’s collected Space Logistics Symposium papers.
            </p>
          </a>
          <a href={familiarization}>
            <span>NTRS catalog record</span>
            <strong>Familiarization manual citation</strong>
            <p>
              The NASA Technical Reports Server record for TD9702A, acquired in 2025 and released
              for public use as a U.S. government work.
            </p>
          </a>
        </div>
        <p className="maint-source">
          Also useful:{" "}
          <a href={maintenanceProcess}>NTRS record for the 1995 maintenance-process paper</a>
        </p>
      </section>

      <section className="maint-section maint-amber" id="future">
        <span className="maint-kicker">07 / A laboratory for the next spacecraft</span>
        <h2>Mars crews will have to repair with less help from Earth.</h2>
        <p>
          Low Earth orbit still allows Mission Control to study a stuck connector, write a new
          procedure, and talk the crew through it within hours. A Mars mission cannot count on that
          loop. Communication delays can stretch from minutes to tens of minutes each way.
        </p>
        <p>
          Future crews will need onboard diagnostics, thorough repair documentation, spare
          components, and the skill to troubleshoot complicated hardware with limited ground
          support. Every ISS failure, replacement, and improvised recovery adds to that knowledge.
        </p>
      </section>

      <section className="maint-section" id="sources">
        <span className="maint-kicker">Mission library</span>
        <h2>The documents behind the repair story.</h2>
        <ul className="maint-source-list">
          <li>
            <a href={familiarization}>
              NASA NTRS: International Space Station Familiarization Manual (TD9702A)
            </a>
          </li>
          <li>
            <a href={familiarizationPdf}>ISS Familiarization PDF, including Section 12 on-orbit maintenance</a>
          </li>
          <li>
            <a href={outpostPdf}>
              NASA: The International Space Station, Operating an Outpost in the New Frontier (PDF)
            </a>
          </li>
          <li>
            <a href={maintenanceProcess}>
              NASA NTRS: ISSA End-to-End On-Orbit Maintenance Process Flow
            </a>
          </li>
          <li>
            <a href={maintenanceProcessPdf}>
              NASA NTRS: 6th Space Logistics Symposium collected papers (PDF)
            </a>
          </li>
          <li>
            <a href={loopB}>NASA: Troubleshooting Space Station Thermal System Issue, December 21, 2026</a>
          </li>
          <li>
            <a href={eva102}>NASA: Astronauts Complete First Spacewalk for Thermal Repairs, December 24, 2026</a>
          </li>
          <li>
            <a href={eva103Go}>NASA: Go for U.S. Spacewalk 103, December 26, 2026</a>
          </li>
          <li>
            <a href={eva103}>NASA: Second Spacewalk Begins to Replace Failed Pump Module, December 27, 2026</a>
          </li>
          <li>
            <a href={eclss}>NASA: Environmental Control and Life Support Systems</a>
          </li>
        </ul>
        <p>
          This independent educational article summarizes public NASA training and operations
          material. It is not an official NASA publication and should not be used as a flight
          procedure.
        </p>
        <Link href="/iss-water-recycling" className="button button--primary">
          Read how the station recycles water →
        </Link>
      </section>

      <PublicFooter
        title="NASA Employees"
        text="Independent stories about the engineering that keeps humanity exploring."
      />
    </main>
  );
}
