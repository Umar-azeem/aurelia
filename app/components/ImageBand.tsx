import Image from "next/image";
import Link from "next/link";

export default function ImageBand() {
  return (
    <section className="image-band reveal">
      <div className="image-band-media">
        <Image
          src="/images/notary-modern-pen-wax-seal.jpg"
          alt="A modern pen resting beside a burgundy wax seal on a notarized document"
          fill
          sizes="(max-width: 900px) 100vw, 50vw"
          className="image-band-image"
        />
        <span className="image-band-tag">Verified · In Person</span>
      </div>

      <div className="image-band-copy">
        <p className="eyebrow"><span></span> Our Standard</p>
        <h2>Precision in every <em>signature</em>.</h2>
        <p>
          Every document is reviewed, sealed, and logged with the same care a
          craftsman gives a final stroke — no shortcuts, no ambiguity.
        </p>
        <ul className="image-band-list">
          <li><i>01</i> State-commissioned notaries</li>
          <li><i>02</i> Dual-verification of identity</li>
          <li><i>03</i> Same-day appointment windows</li>
        </ul>

        {/* CLIENT: exact California notary legal wording goes here */}
        <p className="image-band-legal">
          {/* TODO: paste the client's exact California legal wording here.
              e.g. "A notary public is a public officer appointed and
              commissioned by the Secretary of State..." — use her verbatim text. */}
        </p>

        <Link href="/process" className="text-link">
          See the process <span>→</span>
        </Link>
      </div>
    </section>
  );
}