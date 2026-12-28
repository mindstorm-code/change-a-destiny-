import Image from "next/image";
import Link from "next/link";
import { EmailForm } from "@/components/EmailForm";
import { PageView } from "@/components/PageView";
import { PathAssessment } from "@/components/PathAssessment";
import { StepOne } from "@/components/StepOne";
import { TrackedLink } from "@/components/TrackedLink";
import { STORE_URL, WATER_URL } from "@/lib/links";
import { BOOK_URL } from "@/components/ui";

const MAIN_SITE = "https://changeadestiny.org";

const ART = [
  { file: "art-psalm-23", alt: "Painting, Psalm 23: a green oak on a hillside of yellow wildflowers.", w: 796, h: 637 },
  { file: "art-refresh-me", alt: "Painting, Refresh Me: a waterfall dropping into a mossy stream.", w: 796, h: 637 },
  { file: "art-the-big-one", alt: "Painting, The Big One: a huge blue wave about to break.", w: 796, h: 598 },
  { file: "art-troubadours-dream", alt: "Cover of the CD Troubadour’s Dream: a painted stream through fields.", w: 800, h: 800 },
];

const QUESTIONS = [
  {
    q: "Is this therapy?",
    a: "No. Judah is a licensed therapist, but the guide, the book and the course are faith teaching and practice. They don’t replace seeing a therapist of your own. If you’re in crisis in the US, call or text 988 now.",
  },
  {
    q: "What if I’ve never heard of Yeshua or the biblical feasts?",
    a: "Yeshua is the Hebrew name of Jesus. You don’t need any background for the guide. Part one of the course explains the feasts from the beginning.",
  },
  {
    q: "When does the course start?",
    a: "The date is set once the first group fills. It’s capped at 40 people so the live calls stay small enough to talk.",
  },
  {
    q: "When is the next Faithcation?",
    a: "No dates are posted right now. The Faithcations page has the number to call or text.",
  },
];

const H2 = "font-display text-4xl font-bold leading-[1.05] sm:text-5xl";

function Step({ n }: { n: number }) {
  return (
    <p className="mb-4 inline-block rounded-full bg-clay px-4 py-1 font-display text-xl font-semibold leading-snug text-white">
      Step {n}
    </p>
  );
}

export default function HomePage() {
  return (
    <main>
      <PageView page="home" />

      <section id="guide" className="bg-sky">
        <div className="mx-auto grid max-w-6xl items-center gap-x-14 gap-y-10 px-5 pb-12 pt-8 sm:px-8 md:grid-cols-[1.35fr_1fr] md:py-14">
          <div>
            <h1 className="font-display text-[2.7rem] font-bold leading-[0.98] sm:text-6xl lg:text-[4.6rem]">
              Write one sentence about what God made you for.
            </h1>
            <p className="mt-5 max-w-xl text-xl font-semibold leading-snug sm:text-2xl sm:leading-snug">
              Power, Passion and Purpose is a free Christian guide. You need 15 minutes and one pen.
            </p>
            <p className="mt-4 max-w-xl text-lg leading-snug sm:text-xl sm:leading-snug">
              You&rsquo;ll also name five people who helped you grow and five you can help, and pray
              for them this week. Only have one name? Start there.
            </p>
            <div className="mt-7 max-w-xl">
              <EmailForm kind="guide" />
            </div>
            <p className="mt-2 max-w-xl text-lg leading-snug">
              No card needed. The guide talks about prayer and the Holy Spirit. It&rsquo;s from Judah
              Becker, a Messianic minister and missionary for more than 50 years.
            </p>
          </div>
          <Image
            src="/images/guide-example.jpg"
            alt="A page of example answers from the free guide, including: God made me to restore what is broken, and give people hope."
            width={935}
            height={1210}
            priority
            sizes="(min-width: 768px) 380px, 60vw"
            className="mx-auto w-3/5 max-w-[23rem] shadow-[0_18px_40px_rgba(18,48,79,0.35)] md:w-full"
          />
        </div>
      </section>

      <section id="judah" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-10 md:grid-cols-[1.35fr_1fr] md:gap-14">
          <h2 className="font-display text-5xl font-bold leading-none sm:text-6xl">
            You still believe. You&rsquo;re tired of performing.
          </h2>
          <div>
            <div className="flex items-center gap-4">
              <Image
                src="/images/judah-becker.jpg"
                alt="Judah Becker, wearing glasses, a suit and a striped tie"
                width={178}
                height={213}
                className="h-28 w-24 rounded-md object-cover object-top"
              />
              <p className="font-display text-3xl font-semibold leading-none">Judah Becker</p>
            </div>
            <p className="mt-5">
              Judah is a licensed therapist with a master&rsquo;s degree in counseling. He has served
              for more than 50 years as a minister and missionary. He is Messianic, so the teaching starts
              with Jesus in His own Hebrew setting.
            </p>
            <p className="mt-4">
              The Path is how he teaches people to pray, love the people around them, and serve,
              in steps small enough to keep.
            </p>
          </div>
        </div>
      </section>

      <section id="steps" className="bg-dusk">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[1fr_1.35fr] md:gap-14">
          <h2 className={H2}>The Path has four steps. Take one at a time.</h2>
          <ol className="trail">
            <li>
              <span aria-hidden className="trail-mark font-display">1</span>
              <h3 className="font-display text-2xl font-semibold leading-tight">The free guide</h3>
              <p>Three short exercises on power, passion and purpose, then a week of prayer.</p>
              <a href="#guide" className="link inline-flex min-h-11 items-center">Get the guide</a>
            </li>
            <li>
              <span aria-hidden className="trail-mark font-display">2</span>
              <h3 className="font-display text-2xl font-semibold leading-tight">The book</h3>
              <p>The stories and prayers behind it, in 77 pages.</p>
              <a href="#book" className="link inline-flex min-h-11 items-center">About the book</a>
            </li>
            <li>
              <span aria-hidden className="trail-mark font-display">3</span>
              <h3 className="font-display text-2xl font-semibold leading-tight">The course or a Faithcation</h3>
              <p>Learn it with a group, or live it on a trip.</p>
              <a href="#next" className="link inline-flex min-h-11 items-center">Compare the two</a>
            </li>
            <li>
              <span aria-hidden className="trail-mark font-display">4</span>
              <h3 className="font-display text-2xl font-semibold leading-tight">Your own ministry</h3>
              <p>Lead other people down the same path.</p>
              <a href="#ministry" className="link inline-flex min-h-11 items-center">Start a ministry</a>
            </li>
          </ol>
        </div>
      </section>

      <section id="step-one" className="on-dark bg-moss-deep text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className={H2}>Try a minute of it now.</h2>
            <p className="mt-5 max-w-md text-xl leading-snug">
              One of the first practices is writing down the names of the people already in your
              life. Then you do something small, on purpose, for each one.
            </p>
            <p className="mt-4 max-w-md text-xl leading-snug">
              Type three names and you&rsquo;ll leave with three things to do this week.
            </p>
          </div>
          <StepOne />
        </div>
      </section>

      <section id="book" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr] md:gap-16">
          <Image
            src="/images/the-path-cover.jpg"
            alt="Cover of The Path: Transformative Living. A dirt trail runs through green hills toward snowy mountains."
            width={916}
            height={1346}
            sizes="(min-width: 768px) 340px, 55vw"
            className="w-1/2 max-w-[21rem] shadow-[0_14px_30px_rgba(18,48,79,0.3)] md:w-full"
          />
          <div>
            <Step n={2} />
            <h2 className={H2}>Read the book in one evening.</h2>
            <p className="mt-5 max-w-lg">
              It&rsquo;s 77 pages, about two hours of reading. You learn how to map your
              relationships, pray when you have no words, read slowly, and write down what you
              hear.
            </p>
            <h3 className="mt-7 font-display text-2xl font-semibold leading-tight">
              What it teaches, before you buy
            </h3>
            <ul className="mt-3 max-w-lg list-disc space-y-2 pl-6">
              <li>God still speaks, and the Holy Spirit guides people when they pray.</li>
              <li>Loving God includes doing justice for people who are poor or exploited.</li>
              <li>
                Jesus still frees people from evil spirits. One chapter is a story about this, called
                deliverance.
              </li>
              <li>Jesus is often called Yeshua, His Hebrew name.</li>
            </ul>
            <TrackedLink href={BOOK_URL} step="book-click" className="btn btn-main mt-7">
              Get the book on Amazon
            </TrackedLink>
            <p className="mt-3">Under $10, Kindle or paperback.</p>
            <p className="mt-8 max-w-lg border-t border-hairline pt-6">
              <strong>Reading it with a group?</strong>{" "}
              <Link href="/contact" className="link">
                Tell Judah about it
              </Link>
            </p>
          </div>
        </div>
        <div className="mt-16 border-t-4 border-navy pt-6">
          <h2 className="mb-6 text-lg font-semibold">Not sure where to begin? Answer three questions.</h2>
          <div className="max-w-3xl">
            <PathAssessment />
          </div>
        </div>
      </section>

      <section id="next" className="bg-sky">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <Step n={3} />
          <h2 className={H2}>Go deeper at home, or go and serve.</h2>
          <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-0">
            <div id="cohort" className="border-t-4 border-navy pt-6 md:pr-12">
              <h3 className="font-display text-3xl font-bold leading-tight">Take the course</h3>
              <p className="mt-3">
                Six parts, with short videos and a worksheet for each. In the live group you also
                meet Judah on a call every week.
              </p>
              <p className="mt-3">
                Prices run from $497 to $1,497. Saving a seat costs nothing.
              </p>
              <Link href="/course" className="btn btn-main mt-6">
                See the course
              </Link>
            </div>
            <div id="faithcations" className="border-t-4 border-clay pt-6 md:pl-12">
              <h3 className="font-display text-3xl font-bold leading-tight">Go on a Faithcation</h3>
              <p className="mt-3">
                It&rsquo;s a vacation with a purpose. You rest somewhere beautiful, meet local
                ministers, and serve beside them.
              </p>
              <p className="mt-3">Trips go to Mexico, India, Thailand and Cambodia.</p>
              <TrackedLink
                href={`${MAIN_SITE}/faithcations`}
                step="faithcation-click"
                className="btn btn-main mt-6"
              >
                Plan a Faithcation
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>

      <section id="ministry" className="on-dark bg-navy text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[1.35fr_1fr] md:gap-14">
          <figure>
            <Image
              src="/images/village-well.jpg"
              alt="Visitors and local men look down into a round stone village well while one man lowers a rope."
              width={1425}
              height={950}
              sizes="(min-width: 768px) 640px, 100vw"
              className="aspect-[3/2] w-full rounded-md object-cover"
            />
            <figcaption className="mt-2 text-base">
              Visitors and local men at a village well, November 2022. Photo by Chaithanya, from
              Judah&rsquo;s blog.
            </figcaption>
          </figure>
          <div>
            <Step n={4} />
            <h2 className={H2}>Start a ministry of your own.</h2>
            <p className="mt-5">
              Judah founded Change A Destiny, a nonprofit that works alongside local ministers in
              India, Cambodia and Thailand. If you feel called to lead where you live, begin with
              a conversation.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/contact" className="btn btn-light">
                Write to Judah
              </Link>
              <a href={MAIN_SITE} className="link inline-flex min-h-11 items-center">
                See the work
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* A doorway to the water mission and store. Kept short so the free guide leads. */}
      <section id="more" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-14 md:grid-cols-[1fr_1.6fr] md:gap-16">
          <div id="water">
            <h2 className="font-display text-4xl font-bold leading-[1.05]">Water mission</h2>
            <p className="mt-4">
              Read about Change A Destiny&rsquo;s clean water projects, or get help choosing a
              filter for your own home.
            </p>
            <TrackedLink href={WATER_URL} step="water-click" className="btn btn-line mt-6">
              See the water mission
            </TrackedLink>
          </div>
          <div>
            <h2 className="font-display text-4xl font-bold leading-[1.05]">The store</h2>
            <p className="mt-4">
              Paintings by Katie Becker, the worship CD Troubadour&rsquo;s Dream, and Judah&rsquo;s other
              books.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {ART.map((p) => (
                <Image
                  key={p.file}
                  src={`/images/${p.file}.jpg`}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  sizes="(min-width: 640px) 170px, 45vw"
                  className="aspect-square w-full object-cover"
                />
              ))}
            </div>
            <TrackedLink href={STORE_URL} step="art-click" className="btn btn-line mt-6">
              Visit the store
            </TrackedLink>
          </div>
        </div>
      </section>

      <section className="bg-dusk">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <h2 className={H2}>Before you start</h2>
          <dl className="mt-10 grid gap-x-14 gap-y-9 md:grid-cols-2">
            {QUESTIONS.map((item) => (
              <div key={item.q}>
                <dt className="font-display text-2xl font-semibold leading-tight">{item.q}</dt>
                <dd className="mt-2">{item.a}</dd>
              </div>
            ))}
          </dl>
          <a href="#guide" className="btn btn-main mt-12">
            Get the free guide
          </a>
        </div>
      </section>
    </main>
  );
}
