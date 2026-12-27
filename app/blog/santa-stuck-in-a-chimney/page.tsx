import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "I Built a Kicking Santa in One Afternoon, Mostly From the Couch",
  description:
    "How ChatGPT, 3D printing, and a handful of spare parts got Santa stuck in a chimney.",
  alternates: {
    canonical: "/blog/santa-stuck-in-a-chimney",
  },
  openGraph: {
    title: "I Built a Kicking Santa in One Afternoon, Mostly From the Couch",
    description:
      "How ChatGPT, 3D printing, and a handful of spare parts got Santa stuck in a chimney.",
    url: "/blog/santa-stuck-in-a-chimney",
    type: "article",
    images: [
      {
        url: "https://www.properpolymer.com/og-santa-stuck-in-a-chimney.jpg",
        width: 1200,
        height: 630,
        alt: "I Built a Kicking Santa in One Afternoon, Mostly From the Couch",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "I Built a Kicking Santa in One Afternoon, Mostly From the Couch",
    description:
      "How ChatGPT, 3D printing, and a handful of spare parts got Santa stuck in a chimney.",
    images: ["https://www.properpolymer.com/og-santa-stuck-in-a-chimney.jpg"],
  },
};

export default function SantaStuckInAChimney() {
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            nav.sticky { display: none !important; }
            footer { display: none !important; }
            /* Holiday palette, this post only */
            html:root {
              --background: #102b23;
              --foreground: #fbf5e6;
              --accent: #c8322b;
              --accent-hover: #e6c27a;
              --muted: #a9bfb2;
            }
          `,
        }}
      />

      {/* Candy cane stripe */}
      <div
        aria-hidden="true"
        className="h-2 w-full"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, #c8322b 0 14px, #fbf5e6 14px 28px)",
        }}
      />

      <article className="mx-auto max-w-[680px] px-6 py-16 sm:py-24">
        {/* Logo / Wordmark */}
        <div className="mb-16 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-accent font-mono text-xs font-bold text-white">
            PP
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-foreground">
              Proper Polymer
            </span>
            <span className="block text-[10px] uppercase tracking-widest text-muted">
              Precision Engineered. Trail Tested.
            </span>
          </div>
        </div>

        {/* Title */}
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          I Built a Kicking Santa in One Afternoon, Mostly From the Couch
        </h1>

        {/* Subtitle */}
        <p className="mb-4 text-lg text-muted sm:text-xl sm:leading-relaxed">
          How ChatGPT, 3D printing, and a handful of spare parts got Santa stuck
          in a chimney.
        </p>

        {/* Publication date & byline */}
        <div className="mb-14 text-sm text-[#e6c27a]">
          <time dateTime="2026-12-26">December 26, 2026</time>
          {" · "}
          <a
            href="https://www.linkedin.com/in/chadsittig"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            By Chad Sittig
          </a>
        </div>

        {/* Article body */}
        <div className="space-y-10 text-[15px] leading-[1.8] text-[#d5dfd8] sm:text-base sm:leading-[1.85]">
          <section>
            <h2 className="mb-4 text-xl font-bold tracking-tight text-[#e6c27a]">
              The Idea
            </h2>
            <p className="mb-6">
              Our country club hosts a family gingerbread house decorating
              competition every year. You show up, they give you a gingerbread
              house kit, and you have about an hour to build and decorate it.
              People get pretty competitive. It&rsquo;s fairly common for
              families to bring their own candy, decorations, and elaborate
              props.
            </p>
            <p className="mb-6">
              Naturally, I started thinking about how to introduce
              electromechanical systems into the competition.
            </p>
            <p className="mb-6">
              I had this idea of Santa getting stuck upside down in a chimney,
              with his boots sticking out of the top, desperately kicking his
              legs trying to get free. I wanted something that would make people
              laugh from across the room.
            </p>
            <p className="mb-6">
              There were a few constraints. I was on paternity leave, taking
              care of our four-month-old daughter. I didn&rsquo;t know what size
              gingerbread house we would be given, and I didn&rsquo;t want to
              buy a single component.
            </p>
            <p>
              Oh, and the competition was the following day.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold tracking-tight text-[#e6c27a]">
              The Assignment
            </h2>
            <p className="mb-6">
              I&rsquo;ve spent my career in engineering and manufacturing, and a
              significant portion of my free time designing and building things
              in my shop. More recently, I&rsquo;ve been exploring different
              ways to incorporate AI into my engineering and design workflow.
              This seemed like a fun application.
            </p>
            <p className="mb-6">
              The afternoon before the competition, I opened ChatGPT on my phone
              and described what I wanted to build. I gave it a detailed
              inventory of components I already had in my shop, including a
              handful of servo motors, an Arduino, a USB power bank,
              miscellaneous hardware, and a couple of 3D printers.
            </p>
            <p>
              I asked it to design the mechanisms, create all of the CAD
              geometry, write the Arduino software, and develop the wiring
              diagram. I also asked it to identify conflicting requirements,
              communicate assumptions, and tell me what it couldn&rsquo;t
              verify.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold tracking-tight text-[#e6c27a]">
              Engineering From the Couch
            </h2>
            <p className="mb-6">
              I had configured an MCP (Model Context Protocol) connection
              between ChatGPT and Autodesk Fusion running on my desktop
              computer. In simple terms, this gave ChatGPT the ability to
              interact directly with my CAD software.
            </p>
            <p className="mb-6">
              I could sit on the couch holding my daughter, dictate instructions
              into my phone, and have ChatGPT create and modify actual 3D models
              on my desktop computer. I could review the geometry, question
              design decisions, suggest improvements, and request another
              iteration.
            </p>
            <p className="mb-6">
              I was effectively conducting design reviews from my phone while
              holding a baby.
            </p>
            <p>
              What I enjoyed most about this workflow was how easy it was to
              pick up and put down. Whenever my daughter needed my attention, I
              could put my phone away and pick up exactly where I left off.
              ChatGPT retained the context of the design, the decisions we had
              made, and the constraints we were working within.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold tracking-tight text-[#e6c27a]">
              Getting Santa Stuck
            </h2>
            <p className="mb-6">
              Because we wouldn&rsquo;t know the dimensions of the gingerbread
              house until we arrived, we designed a telescoping chimney that
              could accommodate different roof heights. I also wanted the
              chimney to support itself. I wasn&rsquo;t particularly confident
              in the structural properties of gingerbread and royal icing under
              dynamic loading.
            </p>
            <p className="mb-6">
              One of my favorite contributions from ChatGPT was its suggestion
              to randomize Santa&rsquo;s movements. He would kick frantically,
              pause, seemingly give up, and then start kicking again. He looked
              genuinely frustrated.
            </p>
            <figure className="mb-6">
              {/* Raw HTML because React drops the muted attribute, which blocks autoplay on iOS */}
              <div
                dangerouslySetInnerHTML={{
                  __html: `<video src="/blog/santa-stuck-in-a-chimney/cad-to-reality.mp4" poster="/blog/santa-stuck-in-a-chimney/cad-to-reality-poster.jpg" width="1344" height="672" autoplay muted loop playsinline preload="metadata" aria-label="Fusion CAD model of Santa stuck in a chimney next to the 3D printed version kicking its legs" style="display:block;width:100%;height:auto;border-radius:12px"></video>`,
                }}
              />
              <figcaption className="mt-3 text-sm text-muted">
                The Fusion model and the printed version.
              </figcaption>
            </figure>
            <p>
              We even designed a miniature snow-covered woodpile to conceal the
              battery bank behind the house.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold tracking-tight text-[#e6c27a]">
              A Few Design Reviews
            </h2>
            <p className="mb-6">
              As with any engineering project, there were several iterations.
              I&rsquo;d print a component, evaluate how it fit and functioned,
              and provide feedback. We revised the height adjustment mechanism,
              simplified the assembly, and explored several different ways to
              conceal the electronics. By the time one component finished
              printing, I was often already reviewing the next one.
            </p>
            <p className="mb-6">
              Some of the design discussions were admittedly less technical than
              others. At one point, I expressed concern that Santa&rsquo;s
              backside was a little too voluptuous for a family event. The
              subsequent revision was a little too conservative.
            </p>
            <p>
              There was quite literally a design revision called &ldquo;Happy
              Medium Butt.&rdquo;
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold tracking-tight text-[#e6c27a]">
              The Competition
            </h2>
            <p className="mb-6">
              We did not win.
            </p>
            <p>
              Turns out teenage girls are really good at decorating gingerbread
              houses. No number of servo motors was going to close that gap.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold tracking-tight text-[#e6c27a]">
              One Afternoon
            </h2>
            <p className="mb-6">
              Still, the whole thing came together in one afternoon, and I
              didn&rsquo;t buy a single component.
            </p>
            <p className="mb-6">
              What stuck with me is how much it changed my willingness to pursue
              an idea. I was perfectly capable of designing this myself. But
              given the time available, I probably would have dismissed the idea
              almost immediately.
            </p>
            <p className="mb-6">
              I think about how often that happens in engineering. How many good
              ideas never make it to a prototype because we can&rsquo;t justify
              the time or resources required to explore them? How many
              alternative designs would we evaluate if another iteration took
              minutes instead of hours?
            </p>
            <figure className="mb-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/blog/santa-stuck-in-a-chimney/finished-house.webp"
                alt="My son next to our finished gingerbread house, with Santa's boots sticking out of the chimney"
                width={952}
                height={1190}
                loading="lazy"
                className="block h-auto w-full rounded-xl"
              />
            </figure>
            <p className="mb-6">
              In the meantime, I got to spend the afternoon with my daughter and
              build something ridiculously overengineered for my son.
            </p>
            <p>
              I&rsquo;d call that a pretty productive day.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
