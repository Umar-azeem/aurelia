import { PageFrame, Eyebrow } from "@/components/site-shell";
export default function Privacy() {
  return (
    <PageFrame>
      <main>
        <section className="subpage-hero">
          <Eyebrow>YOUR INFORMATION</Eyebrow>
          <h1>
            Privacy, with <em>care.</em>
          </h1>
          <p>A note on how this demonstration website handles information.</p>
        </section>
        <article className="info-section">
          <div className="callout">
            Demo notice: This site does not submit orders, send email, or upload
            documents to a server. Information entered into the order flow is
            held only in temporary page state and is cleared when you leave or
            refresh.
          </div>
          <h2>Information on this demo</h2>
          <p>
            The order experience is a front-end prototype. No booking is created
            and no document is transmitted or stored. Avoid entering real
            personal or confidential information and do not select sensitive
            documents.
          </p>
          <h2>Future production use</h2>
          <p>
            A live service would require secure server-side order handling,
            private file storage, access controls, retention and deletion
            policies, and a published privacy notice that accurately describes
            the business&apos; practices. Those systems are not configured here.
          </p>
          <h2>Contact</h2>
          <p>
            Questions about the demonstration can be directed to{" "}
            <a href="mailto:irina.notary@gmail.com">
              irina.notary@gmail.com
            </a>
            .
          </p>
        </article>
      </main>
    </PageFrame>
  );
}
