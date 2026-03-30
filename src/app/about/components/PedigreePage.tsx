import React from 'react'

const PedigreePage = () => {
  return (
    <div className="py-35 px-4 max-w-5xl mx-auto">
      {/* Main heading and description section */}
      <div className="mb-16">
        <h1 className="text-4xl font-semibold mb-5 text-center reveal-up">The Pedigree: A Gauss Moto Company</h1>
        <p className="text-lg max-w-xl mx-auto text-center reveal-up">
          Elevatics AI is the intelligence division of Gauss Moto, a leader in
          mobility technology founded in 2018. Headquartered in Silicon
          Valley, California, we sit at the global epicenter of innovation.
        </p>
      </div>

      {/* Three columns section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-29">
        {/* Column 1 */}
        <div className="text-center reveal-left hover-lift">
          <h2 className="text-xl font-semibold mb-3">World-Class Talent</h2>
          <p>
            Our team is comprised of veterans from
            the world&apos;s leading technology giants,
            bringing decades of experience in
            safety, productivity, and operational
            scale.
          </p>
        </div>

        {/* Column 2 */}
        <div className="text-center reveal-up hover-lift">
          <h2 className="text-xl font-semibold mb-3">Global R&D Network</h2>
          <p>
            We maintain strategic research and
            development partnerships across Asia,
            US and Europe, ensuring that Elevatics
            AI integrates the latest global
            advancements
          </p>
        </div>

        {/* Column 3 */}
        <div className="text-center reveal-right hover-lift">
          <h2 className="text-xl font-semibold mb-3">Legacy of Safety</h2>
          <p>
            Rooted in the rigorous standards of our
            AI is built with a &quot;safety-first&quot;
            philosophy.
          </p>
        </div>
      </div>
    </div>
  )
}

export default PedigreePage