import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { readContent } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import "./phones.css";

export const metadata: Metadata = pageMeta({
  title: "Are Astronauts Allowed iPhones on the ISS and Other Missions?",
  description:
    "NASA crews can fly with certified smartphones on the International Space Station and Artemis missions. See what changed, why phones need flight review, and how astronauts stay in touch.",
  path: "/astronauts-iphones-in-space",
  image: "/images/iss-iphone-aurora.jpg",
});

const sources = [
  {
    label: "NASA: Crew-12 walkout, smartphones for the station mission",
    href: "https://www.nasa.gov/blogs/spacestation/2026/02/13/nasas-spacex-crew-12-greet-family-friends-during-walkout/",
  },
  {
    label: "NASA: Expedition 74 debrief, first iPhones sent to the space station",
    href: "https://www.nasa.gov/general/expedition-74-crew-reflects-on-mission-honors-teams-on-earth/",
  },
  {
    label: "NASA Science: Earthset with an iPhone",
    href: "https://science.nasa.gov/image-article/apod-2026-april-22-earthset-with-an-iphone/",
  },
  {
    label: "NASA Planetary Data System: Artemis II instruments, including Apple iPhone 17",
    href: "https://pds.mcp.nasa.gov/investigations/urn%3Anasa%3Apds%3Acontext%3Ainvestigation%3Amission.artemis2/detailed-information",
  },
  {
    label: "NASA Image Library: Anil Menon aboard the station",
    href: "https://images.nasa.gov/details/iss074e0814772",
  },
  {
    label: "NASA Image Library: Aurora photograph from the station",
    href: "https://images.nasa.gov/details/iss074e0814088",
  },
  {
    label: "NASA Image Library: Christina Koch looks at Earth",
    href: "https://images.nasa.gov/details/art002e008487",
  },
  {
    label: "NASA: Apple devices and station computer resources",
    href: "https://www.nasa.gov/centers-and-facilities/johnson/station-nation-meet-tandra-gill-spain-computer-resources-senior-project-manager-in-the-avionics-and-software-office/",
  },
  {
    label: "NASA: Crew internet access on the station",
    href: "https://www.nasa.gov/news-release/nasa-extends-the-world-wide-web-out-into-space/",
  },
  {
    label: "NASA payload guide: off-gassing and commercial hardware",
    href: "https://www.nasa.gov/wp-content/uploads/2020/10/pdguide_payloadengineering_20220302.pdf",
  },
  {
    label: "NASA Spaceport News: STS-135 carried an iPhone for a station experiment",
    href: "https://www3.nasa.gov/centers/kennedy/pdf/567921main_jul8-2011.pdf",
  },
  {
    label: "NASA: Smartphone photos from PhoneSat orbit",
    href: "https://www.nasa.gov/image-article/smartphone-photos-from-orbit/",
  },
  {
    label: "NASA: PhoneSat 2.4 used a consumer smartphone as satellite avionics",
    href: "https://www.nasa.gov/news-release/nasas-latest-space-technology-small-satellite-phones-home/",
  },
] as const;

export default async function AstronautIphonesPage() {
  const content = await readContent();

  return (
    <main className="page-shell phone-page">
      <PublicHeader
        eyebrow="Crew life / Phones in orbit"
        title="iPhones on NASA Missions"
        links={content.site.nav}
      />

      <section className="phone-hero">
        <Image
          src="/images/iss-iphone-aurora.jpg"
          alt="Aurora australis over the southern Indian Ocean, photographed from the International Space Station"
          fill
          priority
          sizes="(max-width: 760px) 100vw, 1400px"
        />
        <div className="phone-hero-copy">
          <span className="phone-kicker">Crew electronics / smartphones</span>
          <h2>
            Are astronauts allowed
            <br />
            to have iPhones?
          </h2>
          <p>
            Yes. NASA crews can fly with certified smartphones on the International Space Station
            and on Artemis missions. The phones help crews photograph the trip, record messages,
            and stay connected with people on Earth.
          </p>
          <div className="phone-hero__actions">
            <a href="#answer" className="button button--primary">
              Read the short answer
            </a>
            <a href="#photos" className="button button--ghost">
              See the photos
            </a>
          </div>
        </div>
        <figure className="phone-hero-device">
          <Image
            src="/images/iss-iphone-menon.jpg"
            alt="NASA astronaut Anil Menon floating in the International Space Station Unity module, with a smartphone beside him"
            width={1440}
            height={1920}
            priority
            sizes="(max-width: 980px) 92vw, 420px"
          />
          <figcaption>
            A smartphone rests beside Anil Menon in the station’s Unity module. Chris Williams took
            this July 15, 2026 photo. NASA image metadata lists an iPhone 17 Pro Max.
          </figcaption>
        </figure>
        <small className="phone-credit">
          Background: NASA/Chris Williams, aurora photograph from the station, May 30, 2026.
        </small>
      </section>

      <nav className="phone-nav" aria-label="Article sections">
        <a href="#answer">The short answer</a>
        <a href="#change">What changed</a>
        <a href="#before">Before smartphones</a>
        <a href="#safety">Flight safety</a>
        <a href="#contact">Staying in touch</a>
        <a href="#photos">Station photos</a>
        <a href="#missions">Artemis and other missions</a>
        <a href="#history">Earlier phone flights</a>
        <a href="#faq">FAQ</a>
        <a href="#sources">Sources</a>
      </nav>

      <section className="phone-section phone-light" id="answer">
        <span className="phone-kicker">01 / The short answer</span>
        <h2>
          Certified smartphones
          <br />
          fly with NASA crews.
        </h2>
        <p className="phone-lead">
          NASA’s SpaceX Crew-12 mission, launched February 13, 2026, was the first station crew
          NASA described as flying with the latest smartphones. The agency said the phones would
          help crew members record messages for loved ones, document the journey, and share the
          story of the flight.
        </p>
        <p>
          Artemis II followed in April 2026. NASA’s Planetary Data System lists an Apple iPhone 17
          among the instruments carried on the Orion spacecraft. NASA’s Astronomy Picture of the
          Day later featured an Earthset video that Commander Reid Wiseman recorded with an iPhone
          during the lunar flyby.
        </p>
        <div className="phone-answer">
          <article>
            <h3>Space station</h3>
            <p>
              NASA later recorded Expedition 74 as the first time iPhones were sent to the
              International Space Station.
            </p>
          </article>
          <article>
            <h3>Artemis II</h3>
            <p>
              The lunar flyby crew photographed and filmed with iPhones, including Earth views
              from Orion.
            </p>
          </article>
          <article>
            <h3>Flight review</h3>
            <p>
              A phone still has to be cleared for the spacecraft. Cabin electronics are reviewed
              for hazards before they fly.
            </p>
          </article>
        </div>
      </section>

      <section className="phone-section" id="change">
        <span className="phone-kicker">02 / What changed</span>
        <h2>
          Smartphones joined the
          <br />
          crew kit in 2026.
        </h2>
        <p className="phone-lead">
          On launch day, NASA Kennedy wrote that smartphones were new for Crew-12. Jessica Meir,
          Jack Hathaway, Sophie Adenot, and Andrey Fedyaev would have the latest smartphones while
          orbiting Earth.
        </p>
        <p>
          After the expedition returned, NASA Johnson described the same milestone in plain terms:
          Expedition 74 marked the first time iPhones were sent to the space station, so crew
          members could capture more of their experiences and connect with loved ones back home.
        </p>
        <p>
          NASA’s public image library supports that account. Station photographs from 2026 carry
          camera metadata for an iPhone 17 Pro Max, including crew portraits, Earth views, and
          everyday scenes inside the modules. Later station crews continued to use the same kind
          of camera. A November 29, 2026 selfie by Canadian Space Agency astronaut Joshua Kutryk
          is one example.
        </p>
        <div className="phone-note">
          NASA’s own pages use both “smartphones” and “iPhones.” Image-library metadata identifies
          many of the released 2026 crew photos as iPhone 17 Pro Max captures. This article follows
          those NASA records.
        </div>
      </section>

      <section className="phone-section phone-light" id="before">
        <span className="phone-kicker">03 / Before smartphones</span>
        <h2>
          Tablets, laptops, and cameras
          <br />
          already lived on the station.
        </h2>
        <p className="phone-lead">
          Station crews were never cut off from modern electronics. NASA’s computer resources team
          supplies iPads and the apps that give astronauts internet access, along with Bluetooth
          speakers, AirPods, video projectors, and screens.
        </p>
        <p>
          Those tablets serve work and personal life. Crews use them for procedures, email, web
          browsing, streaming, and contact with family. Professional cameras remain the tools for
          many official photographs. Smartphones added a faster way to catch informal moments.
        </p>
        <figure className="phone-figure">
          <Image
            src="/images/iss-tablet-williams.jpg"
            alt="NASA astronaut Suni Williams reading procedures on a computer tablet inside the International Space Station"
            width={1920}
            height={1280}
            sizes="(max-width: 760px) 100vw, 1100px"
          />
          <figcaption>
            Suni Williams checks research procedures on a tablet while working at the Combustion
            Integrated Rack, October 4, 2024. NASA photo.
          </figcaption>
        </figure>
      </section>

      <section className="phone-section" id="safety">
        <span className="phone-kicker">04 / Flight safety</span>
        <h2>
          A store-bought phone
          <br />
          still has to pass review.
        </h2>
        <p className="phone-lead">
          Spacecraft cabins are closed environments. NASA reviews hardware that will be opened or
          used in those spaces because materials can release gases, batteries can fail, and
          electronics can interfere with vehicle systems.
        </p>
        <p>
          NASA’s payload guidance explains the cabin concern in everyday language: when materials
          release gases into the pressurized environment, that is off-gassing, and toxic off-gassing
          can create a hazardous atmosphere for the crew. The same guidance notes that some
          unmodified commercial hardware can be evaluated without a full off-gas test when the
          amount of plastic and similar material stays under a set limit, with exclusions for
          certain liquids, foams, and other materials.
        </p>
        <p>
          Station computer managers also certify hardware before it joins the orbiting laboratory’s
          network. A phone that flies with a crew is treated as flight hardware, even when the
          model is familiar from everyday life on Earth.
        </p>
        <div className="phone-cards">
          <article>
            <h3>Cabin air</h3>
            <p>
              Materials are checked so the closed atmosphere stays within spacecraft limits.
            </p>
          </article>
          <article>
            <h3>Power and batteries</h3>
            <p>
              Portable electronics carry their own power sources, which have to be acceptable for
              the vehicle.
            </p>
          </article>
          <article>
            <h3>Vehicle systems</h3>
            <p>
              Radios and electronics are reviewed so crew devices stay compatible with the
              spacecraft.
            </p>
          </article>
          <article>
            <h3>Certified use</h3>
            <p>
              Approval covers the device NASA cleared for that mission, including how the crew is
              allowed to use it.
            </p>
          </article>
        </div>
      </section>

      <section className="phone-section phone-light" id="contact">
        <span className="phone-kicker">05 / Staying in touch</span>
        <h2>
          A phone in orbit uses
          <br />
          the spacecraft’s links.
        </h2>
        <p className="phone-lead">
          Astronauts already called home, sent email, and used the internet before smartphones
          arrived. Those services travel through the station’s communications system, including
          high-speed Ku-band links to the ground, rather than through ordinary cell towers.
        </p>
        <p>
          NASA has described station phone calls as connections routed through onboard computers.
          Crew internet access likewise depends on the station’s link to Earth. When that link is
          available, crews can browse, message, and video-call. When it drops, personal
          connectivity waits with it.
        </p>
        <p>
          NASA’s Crew-12 announcement described the new phones as tools for recording messages,
          documenting the journey, and sharing the mission. Expedition 74’s later summary added
          that the iPhones helped crew members capture the experience and connect with loved ones.
          The useful picture is a certified camera and personal device inside the spacecraft’s
          communications system.
        </p>
      </section>

      <section className="phone-section" id="photos">
        <span className="phone-kicker">06 / Station photos</span>
        <h2>
          The pictures themselves
          <br />
          show the phones at work.
        </h2>
        <p className="phone-lead">
          NASA’s image library is the clearest public record of smartphone use on the station.
          Captions identify the crew and the scene. Embedded camera data identify the phone.
        </p>
        <div className="phone-gallery">
          <figure>
            <Image
              src="/images/iss-iphone-kutryk.jpg"
              alt="Canadian Space Agency astronaut Joshua Kutryk taking a selfie beside a lettuce plant on the International Space Station"
              width={1920}
              height={1440}
              sizes="(max-width: 760px) 100vw, 540px"
            />
            <figcaption>
              Joshua Kutryk takes a lunchtime selfie with station-grown lettuce, November 29, 2026.
              NASA metadata lists an iPhone 17 Pro Max front camera. Credit: CSA.
            </figcaption>
          </figure>
          <figure>
            <Image
              src="/images/iss-iphone-aurora.jpg"
              alt="Green and red aurora above Earth, photographed from the International Space Station"
              width={1920}
              height={1440}
              sizes="(max-width: 760px) 100vw, 540px"
            />
            <figcaption>
              Aurora australis over the southern Indian Ocean, May 30, 2026. Chris Williams took
              the photograph from the station. NASA metadata lists an iPhone 17 Pro Max.
            </figcaption>
          </figure>
        </div>
        <p>
          NASA TV coverage on December 27, 2026, also shows the devices in ordinary station work.
          Inside the Quest airlock, crew members used tablets and a smartphone while spacewalkers
          in suits worked nearby. NASA outfits station crews with iPads, and iPhones joined that
          kit in 2026. These stills show the tablets and handheld devices in use during that
          airlock work.
        </p>
        <div className="phone-gallery phone-gallery--three">
          <figure>
            <Image
              src="/images/iss-airlock-tablet-held.jpg"
              alt="A crew member holding a tablet in the International Space Station Quest airlock while suited spacewalkers work nearby"
              width={1024}
              height={537}
              sizes="(max-width: 980px) 100vw, 920px"
            />
            <figcaption>
              A crew member holds a tablet in the Quest airlock. NASA TV still, December 27, 2026.
            </figcaption>
          </figure>
          <figure>
            <Image
              src="/images/iss-airlock-tablet-foreground.jpg"
              alt="A tablet with a bright screen in the foreground of the International Space Station airlock during suit operations"
              width={1024}
              height={871}
              sizes="(max-width: 980px) 100vw, 920px"
            />
            <figcaption>
              A tablet screen stays in view during airlock suit work. NASA TV still, December 27,
              2026.
            </figcaption>
          </figure>
          <figure>
            <Image
              src="/images/iss-airlock-smartphone.jpg"
              alt="A suited astronaut holding a smartphone in the International Space Station Quest airlock"
              width={1024}
              height={546}
              sizes="(max-width: 980px) 100vw, 920px"
            />
            <figcaption>
              A spacewalker holds a smartphone in the Quest airlock. A crewmate in the foreground
              holds a small camera. NASA TV still, December 27, 2026.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="phone-section phone-light" id="missions">
        <span className="phone-kicker">07 / Artemis and other missions</span>
        <h2>
          The same phone policy
          <br />
          reached the Moon flyby.
        </h2>
        <p className="phone-lead">
          Artemis II launched April 1, 2026, with Reid Wiseman, Victor Glover, Christina Koch, and
          Jeremy Hansen. NASA’s Planetary Data System lists the Apple iPhone 17 beside Orion’s
          engineering cameras, Nikon cameras, and a Microsoft Surface Pro.
        </p>
        <p>
          The crew used those phones as working cameras. NASA released a photograph of Koch looking
          back at Earth from an Orion window. The image metadata records an iPhone 17 Pro Max front
          camera. Another released photo shows Glover, Wiseman, and Hansen preparing lunar-flyby
          cameras. That frame was also captured with an iPhone 17 Pro Max.
        </p>
        <p>
          On April 6, 2026, Wiseman recorded Earth setting behind the Moon. NASA’s Astronomy
          Picture of the Day described the video as an iPhone recording at 8x zoom. The phone was
          part of a deep-space test flight, alongside the mission’s dedicated cameras.
        </p>
        <div className="phone-gallery">
          <figure>
            <Image
              src="/images/artemis-iphone-koch.jpg"
              alt="NASA astronaut Christina Koch in silhouette, looking at Earth through an Orion spacecraft window"
              width={1920}
              height={1440}
              sizes="(max-width: 760px) 100vw, 540px"
            />
            <figcaption>
              Christina Koch looks back at Earth from Orion. NASA metadata lists an iPhone 17 Pro
              Max. NASA caption date: April 4, 2026.
            </figcaption>
          </figure>
          <figure>
            <Image
              src="/images/artemis-iphone-crew.jpg"
              alt="Artemis II astronauts Victor Glover, Reid Wiseman, and Jeremy Hansen preparing cameras inside Orion"
              width={1920}
              height={1440}
              sizes="(max-width: 760px) 100vw, 540px"
            />
            <figcaption>
              Glover, Wiseman, and Hansen prepare cameras before the lunar flyby, April 6, 2026.
              NASA metadata lists an iPhone 17 Pro Max. The phones themselves are outside the frame.
            </figcaption>
          </figure>
        </div>
        <p>
          Rules can differ by vehicle and by agency. A NASA station mission, an Artemis flight, a
          Soyuz seat, and a commercial mission each fly under their own hardware lists. The public
          NASA record for 2026 is specific: certified smartphones flew with Crew-12 to the station,
          and iPhones flew with Artemis II.
        </p>
      </section>

      <section className="phone-section" id="history">
        <span className="phone-kicker">08 / Earlier phone flights</span>
        <h2>
          Phones reached space
          <br />
          before they joined the crew kit.
        </h2>
        <p className="phone-lead">
          Smartphones had already flown as experiments and as satellite hardware. Those flights
          showed that consumer electronics could survive launch and operate in orbit. They were
          separate from a crew member carrying a phone for personal photos and messages.
        </p>
        <p>
          In July 2011, NASA’s Kennedy Space Center newspaper reported that space shuttle Atlantis
          was carrying an iPhone on STS-135 for a station experiment. Odyssey Space Research had
          built a SpaceLab app that used the phone’s gyroscope, accelerometer, cameras, and
          processor. The device rode inside a NanoRacks platform on the station.
        </p>
        <p>
          In April 2013, NASA’s PhoneSat project launched three small satellites that used consumer
          smartphones as flight computers. The phones took pictures of Earth and sent the image
          data home in small packets. A later PhoneSat used a Samsung Nexus S smartphone as the
          spacecraft’s brain. NASA flew those phones as satellite avionics.
        </p>
        <figure className="phone-figure">
          <Image
            src="/images/phonesat-earth.jpg"
            alt="Reconstructed Earth photographs taken by NASA PhoneSat smartphones in orbit"
            width={1041}
            height={781}
            sizes="(max-width: 760px) 100vw, 900px"
          />
          <figcaption>
            Earth images reconstructed from photographs taken by NASA PhoneSat smartphones in
            April 2013. Credit: NASA Ames.
          </figcaption>
        </figure>
      </section>

      <section className="phone-section phone-light" id="faq">
        <span className="phone-kicker">09 / FAQ</span>
        <h2>Common questions</h2>
        <div className="phone-faq">
          <article>
            <h3>Are astronauts allowed to have iPhones on the ISS?</h3>
            <p>
              Yes. NASA sent iPhones to the station with the Crew-12 and Expedition 74 crews, and
              later station photographs continue to show iPhone camera metadata.
            </p>
          </article>
          <article>
            <h3>Did Artemis astronauts have iPhones?</h3>
            <p>
              Yes. NASA’s Artemis II records list an Apple iPhone 17, and released mission photos
              and video were captured with iPhones.
            </p>
          </article>
          <article>
            <h3>Can an astronaut use a personal phone the way people do on Earth?</h3>
            <p>
              The phone still has to be cleared for flight. Calls, email, and internet on the
              station use the spacecraft’s communications links. Ordinary cell towers do not serve
              the orbit.
            </p>
          </article>
          <article>
            <h3>What did crews use before smartphones?</h3>
            <p>
              Certified iPads, laptops, and cameras. Tablets supported procedures, internet access,
              and family contact. Professional cameras handled much of the official photography.
            </p>
          </article>
          <article>
            <h3>Was an iPhone ever in space before 2026?</h3>
            <p>
              Yes. STS-135 carried an iPhone in 2011 for a station experiment, and NASA PhoneSats
              used consumer smartphones as satellite computers. Those were research and technology
              flights.
            </p>
          </article>
        </div>
      </section>

      <section className="phone-section" id="sources">
        <span className="phone-kicker">10 / Sources</span>
        <h2>Public NASA records</h2>
        <p>
          This independent educational article summarizes public NASA mission notes, image-library
          records, and technical guidance. It is not an official NASA publication.
        </p>
        <ul className="phone-source-list">
          {sources.map((source) => (
            <li key={source.href}>
              <a href={source.href}>{source.label}</a>
            </li>
          ))}
        </ul>
        <Link href="/how-astronauts-repair-international-space-station" className="button button--primary">
          Read how astronauts repair the station
        </Link>
      </section>

      <PublicFooter
        title="NASA Employees"
        text="Independent stories about the engineering that keeps humanity exploring."
      />
    </main>
  );
}
