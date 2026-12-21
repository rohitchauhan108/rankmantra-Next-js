import React from 'react'
import { SectionHeading } from './fx'

function Review() {
  return (
    <div>
        <div className="mb-10">
          <SectionHeading
            eyebrow="Testimonials"
            title="What Our"
            highlight="Clients Say"
            lead="Real Google reviews from businesses in Dehradun, across India and abroad that we've helped grow."
          />
        </div>
        <iframe
          src="https://widgets.sociablekit.com/google-reviews/iframe/25725773"
          title="RankMantra Google reviews"
          frameBorder="0"
          width="100%"
          height="620px"
        ></iframe>
    </div>
  )
}

export default Review