import Image from 'next/image'
import React from 'react'

function Doc() {
  return (
    <section className="intro-strip my-2">
      {/* Image — 40% on desktop, full width on mobile */}
       <span className="intro-number">01 — 06</span>

     

      <p>
        DOCUMENTS DESERVE A<br />
        <em>PERSONAL TOUCH.</em>
      </p>

      <p className="intro-text">
        From a single signature to international document authentication, we
        make every step feel considered.
      </p>

      <span className="intro-rule" />
      <div className="intro-image">
        <Image
          src="/img/cp5.png"
          alt="Notary seal, fountain pen and burgundy wax on warm ivory paper"
          fill
          sizes="(max-width: 760px) 100vw, 40vw"
          className="object-cover"
          priority
        />
      </div>
    </section>
  )
}

export default Doc