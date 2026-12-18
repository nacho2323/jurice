type GoogleReviewsProps = {
  rating?: string
  opinionCount?: number
}

export function GoogleReviews({ rating = '4,9', opinionCount = 89 }: GoogleReviewsProps) {
  return (
    <div className="google-reviews" role="img" aria-label={`Calificación ${rating} en Google, ${opinionCount} opiniones`}>
      <span className="google-reviews-stars" aria-hidden="true">★★★★★</span>
      <strong className="google-reviews-rating">{rating}</strong>
      <span>en Google</span>
      <span className="google-reviews-separator" aria-hidden="true">·</span>
      <span>({opinionCount} opiniones)</span>
    </div>
  )
}
