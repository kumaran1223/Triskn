"use client";

const reviews = [
  {
    id: 1,
    text: "My skin has never looked better! The hydrating serum is a game-changer.",
    author: "Priya S.",
    rating: 5,
  },
  {
    id: 2,
    text: "Finally found a moisturizer that doesn't break me out. Absolutely love it!",
    author: "Ananya M.",
    rating: 5,
  },
  {
    id: 3,
    text: "The clinical approach to skincare really shows in the results.",
    author: "Rahul K.",
    rating: 5,
  },
  {
    id: 4,
    text: "Visible results in just 2 weeks. My dark spots have faded significantly.",
    author: "Sneha R.",
    rating: 5,
  },
  {
    id: 5,
    text: "Premium quality without the premium price tag. Highly recommend!",
    author: "Arjun P.",
    rating: 5,
  },
  {
    id: 6,
    text: "The cleanser is so gentle yet effective. Perfect for sensitive skin.",
    author: "Meera T.",
    rating: 5,
  },
  {
    id: 7,
    text: "I've tried many brands, but TRISKN is by far the best for my skin.",
    author: "Vikram D.",
    rating: 5,
  },
  {
    id: 8,
    text: "The face cream gives such a natural glow. Getting compliments daily!",
    author: "Kavya L.",
    rating: 5,
  },
  {
    id: 9,
    text: "Science-backed and results-driven. This is the future of skincare.",
    author: "Aditya G.",
    rating: 5,
  },
  {
    id: 10,
    text: "My dermatologist recommended TRISKN, and I'm so glad she did!",
    author: "Nisha B.",
    rating: 5,
  },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex space-x-1">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < rating ? "text-yellow-400" : "text-gray-300"}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const ReviewCard = ({ review }: { review: typeof reviews[0] }) => (
  <div className="flex-shrink-0 w-80 bg-white rounded-lg p-6 shadow-sm border border-gray-100 mx-3">
    <StarRating rating={review.rating} />
    <p className="mt-4 text-gray-600 text-sm leading-relaxed">&ldquo;{review.text}&rdquo;</p>
    <p className="mt-4 text-gray-900 font-medium text-sm">{review.author}</p>
  </div>
);

export default function Reviews() {
  return (
    <section className="py-20 md:py-28 bg-[#FAFAFA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">
            What Our Customers Say
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 tracking-tight">
            Customer Reviews
          </h2>
          <div className="mt-6 w-16 h-px bg-gray-300 mx-auto" />
        </div>
      </div>

      {/* Marquee Container */}
      <div className="relative">
        <div className="flex animate-marquee">
          {/* First set of reviews */}
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
          {/* Duplicate for seamless loop */}
          {reviews.map((review) => (
            <ReviewCard key={`dup-${review.id}`} review={review} />
          ))}
        </div>
      </div>

      {/* Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex flex-wrap justify-center items-center gap-8 text-gray-400 text-sm">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span>Dermatologically Tested</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Cruelty Free</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            <span>Paraben Free</span>
          </div>
        </div>
      </div>
    </section>
  );
}

