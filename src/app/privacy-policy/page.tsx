import type { Metadata } from "next";
import { Kicker } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy | The Path: Transformative Living",
  description: "How Change A Destiny collects, uses, and protects your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
      <Kicker>Legal</Kicker>
      <h1 className="font-display text-3xl uppercase text-cream sm:text-4xl">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted">Last updated: December 2026</p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted sm:text-base">
        <section>
          <h2 className="font-display text-lg uppercase tracking-wide text-cream">
            Who we are
          </h2>
          <p className="mt-3">This policy covers path.changeadestiny.org, which is run by Change A Destiny Inc., a 501(c)(3) nonprofit organization (EIN 35-2380335). It covers the free guide, the book pages, The Path Course, the contact form, and our email and text messages.</p>
          <p className="mt-3">&ldquo;We&rdquo; and &ldquo;us&rdquo; below mean Change A Destiny.</p>
        </section>

        <section>
          <h2 className="font-display text-lg uppercase tracking-wide text-cream">
            What we collect
          </h2>
          <p className="mt-3"><strong className="text-cream">When you ask for the free guide or save a course seat:</strong> your email address, and your yes to being emailed.</p>
          <p className="mt-3"><strong className="text-cream">When you use the contact form:</strong> your name, email address and message, and your phone number if you give one.</p>
          <p className="mt-3"><strong className="text-cream">When you sign up for text messages:</strong> your mobile number, your yes to being texted, and your name if you give one.</p>
          <p className="mt-3"><strong className="text-cream">With each email or text signup</strong> we also keep a record that you agreed: the date and time, the site you were on, which wording you saw, your internet (IP) address and your browser type.</p>
          <p className="mt-3"><strong className="text-cream">After you sign up,</strong> we may record whether an email was opened, a link was clicked, or a text was answered.</p>
          <p className="mt-3"><strong className="text-cream">What stays with you:</strong> your answers to the Path Assessment and anything you type into the exercises on this site stay in your browser. They aren&rsquo;t sent to us or saved.</p>
        </section>

        <section>
          <h2 className="font-display text-lg uppercase tracking-wide text-cream">
            How we count visits
          </h2>
          <p className="mt-3">We count visits so we know which pages help people. For each page or button we record the time, the kind of device (phone, tablet or computer), the website that sent you here, and any campaign label in the link.</p>
          <p className="mt-3">We don&rsquo;t use advertising trackers, and we don&rsquo;t set cookies to follow you. Your IP address and browser type are turned into a scrambled code that changes every day. The count keeps that code and doesn&rsquo;t keep the address.</p>
          <p className="mt-3">If your browser sends a Do Not Track or Global Privacy Control signal, your visit isn&rsquo;t counted.</p>
        </section>

        <section>
          <h2 className="font-display text-lg uppercase tracking-wide text-cream">
            How we use it
          </h2>
          <p className="mt-3">We use your information to:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Give you the guide, the course seat or the answer you asked for</li>
            <li>Email you updates about the book, the course, Faithcations and Change A Destiny&rsquo;s work, if you ticked the box</li>
            <li>Text you, only if you signed up for texts separately</li>
            <li>Prove that you agreed to be contacted</li>
            <li>Keep the records a nonprofit has to keep</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-lg uppercase tracking-wide text-cream">
            Where it is kept
          </h2>
          <p className="mt-3">Email and text signups are stored in VOS, the online customer system we use to keep our contact list. Visit counts are stored there too.</p>
          <p className="mt-3">Contact form messages are saved in Change A Destiny&rsquo;s contact system, and a copy is emailed to Judah Becker.</p>
          <p className="mt-3">We keep your information until you ask us to delete it.</p>
        </section>

        <section>
          <h2 className="font-display text-lg uppercase tracking-wide text-cream">
            What we don&rsquo;t do
          </h2>
          <p className="mt-3">
            We do not sell your information. We do not share your name, email,
            phone number, or Path Assessment answers with third parties for
            their own marketing purposes. Your phone number is only ever added
            to our SMS list after you explicitly opt in — never automatically
            from an email or purchase.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg uppercase tracking-wide text-cream">
            Emails, and how to stop them
          </h2>
          <p className="mt-3">Emails come from Change A Destiny. Every update email has an unsubscribe link. Use it and the updates stop. We may still email you about something you bought or asked us for.</p>
          <p className="mt-3">You can also write to <a href="mailto:judah@changeadestiny.org" className="text-gold-bright underline">judah@changeadestiny.org</a> and ask us to take you off the list.</p>
        </section>

        <section>
          <h2 className="font-display text-lg uppercase tracking-wide text-cream">
            SMS communications
          </h2>
          <p className="mt-3">
            If you opt in to text messages, message frequency varies (typically
            no more than a few messages over a two-week period, and periodically
            afterward). Message and data rates may apply. Reply{" "}
            <strong className="text-cream">HELP</strong> for help or{" "}
            <strong className="text-cream">STOP</strong> to cancel at any time —
            see our{" "}
            <a href="/terms" className="underline hover:text-cream">
              Terms and Conditions
            </a>{" "}
            for full program details.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg uppercase tracking-wide text-cream">
            See, correct or delete your information
          </h2>
          <p className="mt-3">Write to <a href="mailto:judah@changeadestiny.org" className="text-gold-bright underline">judah@changeadestiny.org</a> and ask to see, correct or delete what we hold about you. We&rsquo;ll answer as soon as we can.</p>
          <p className="mt-3">If you unsubscribe or ask to be deleted, we keep enough to make sure we don&rsquo;t contact you again.</p>
        </section>

        <section>
          <h2 className="font-display text-lg uppercase tracking-wide text-cream">
            Payments
          </h2>
          <p className="mt-3">This site doesn&rsquo;t take payments today, and saving a course seat doesn&rsquo;t ask for a card. The book is sold by Amazon, under Amazon&rsquo;s own privacy policy.</p>
          <p className="mt-3">Before course payments open, this page will name the company that handles them.</p>
        </section>

        <section>
          <h2 className="font-display text-lg uppercase tracking-wide text-cream">
            Children&rsquo;s Privacy
          </h2>
          <p className="mt-3">
            Our Services are intended only for users who are at least 18
            years of age, consistent with the Eligibility requirement in our{" "}
            <a href="/terms" className="underline hover:text-cream">
              Terms and Conditions
            </a>
            . We do not target children or knowingly collect information
            from anyone under 18. If we learn that we have collected
            Personal Information from someone under 18, we will investigate
            and, if appropriate, delete that information from our systems.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg uppercase tracking-wide text-cream">
            SMS Messaging Terms &ndash; THE PATH
          </h2>
          <p className="mt-3">
            This section describes the SMS marketing consent offered on our{" "}
            <a href="/contact" className="underline hover:text-cream">
              Contact page
            </a>
            , separate from the Path Updates program described above. By
            providing your phone number and opting in to SMS communications
            there, you expressly consent to receive marketing and
            promotional text messages from The Path at the mobile number you
            provided. Messages may include, but are not limited to:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Promotional offers, discounts, and special deals</li>
            <li>Upcoming events, experiences, and announcements</li>
            <li>New services, products, and availability updates</li>
            <li>Marketing campaigns and other promotional communications</li>
          </ul>
          <p className="mt-3">
            <strong className="text-cream">Message Frequency:</strong>{" "}
            Message frequency varies. You may receive up to 10 messages per
            month.
          </p>
          <p className="mt-3">
            <strong className="text-cream">Message and Data Rates:</strong>{" "}
            Message and data rates may apply depending on your mobile
            carrier and service plan.
          </p>
          <p className="mt-3">
            <strong className="text-cream">Consent:</strong> Consent to
            receive marketing text messages is not a condition of purchase.
          </p>
          <p className="mt-3">
            <strong className="text-cream">Opt-Out Instructions:</strong> You
            may opt out of SMS communications at any time by replying{" "}
            <strong className="text-cream">STOP</strong> to any text message
            from THE PATH. After opting out, you will no longer receive
            marketing text messages unless you opt in again.
          </p>
          <p className="mt-3">
            <strong className="text-cream">Support:</strong> For assistance,
            reply <strong className="text-cream">HELP</strong> to any message
            or contact THE PATH through the contact information provided on
            our website.
          </p>
          <p className="mt-3">
            <strong className="text-cream">Privacy:</strong> Mobile
            information, SMS opt-in data, and messaging consent will not be
            shared with third parties or affiliates for marketing or
            promotional purposes.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg uppercase tracking-wide text-cream">
            Third-Party Websites
          </h2>
          <p className="mt-3">
            Our website may contain links to websites or services operated
            by third parties. We are not responsible for the privacy
            practices, content, availability, or security of third-party
            websites. We encourage users to review the privacy policies of
            any third-party websites they visit.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg uppercase tracking-wide text-cream">
            Third-Party Service Providers
          </h2>
          <p className="mt-3">
            We may use third-party service providers to support our website
            and business operations, including hosting, email delivery, SMS
            delivery, customer relationship management, analytics, payment
            processing, and security. These providers may access personal
            information only as necessary to perform authorized services on
            our behalf. SMS opt-in data and consent are excluded from
            marketing-related sharing and will not be provided to third
            parties or affiliates for their marketing or promotional
            purposes.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg uppercase tracking-wide text-cream">
            Changes to This Privacy Policy
          </h2>
          <p className="mt-3">
            We may update this Privacy Policy periodically to reflect
            changes in our business practices, services, technology, or
            legal requirements. Any updates will be posted on this page with
            a revised Last Updated date. We encourage you to review this
            Privacy Policy periodically.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg uppercase tracking-wide text-cream">
            Contact us
          </h2>
          <p className="mt-3">
            If you have questions about this Privacy Policy, our privacy
            practices, or your personal information, please contact:
          </p>
          <p className="mt-3">
            Change A Destiny Inc.
            <br />
            1549 Northfield Road, Suite 18
            <br />
            Cedar City, UT 84721
            <br />
            Phone:{" "}
            <a href="tel:+12538615715" className="underline hover:text-cream">
              (253) 861-5715
            </a>
            <br />
            Email:{" "}
            <a
              href="mailto:judah@changeadestiny.org"
              className="underline hover:text-cream"
            >
              judah@changeadestiny.org
            </a>
            <br />
            Website:{" "}
            <a
              href="https://path.changeadestiny.org"
              className="underline hover:text-cream"
            >
              path.changeadestiny.org
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}
