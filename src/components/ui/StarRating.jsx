export const StarRating = ({ count = 5, filled = 0 }) => {
  const stars = []
  for (let i = 1; i <= count; i++) {
    stars.push(
      <svg
        key={i}
        className="text-gold-400 fill-current w-4 h-4"
        viewBox="0 0 24 24"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5.43 2.17 2.18 5.43L12 17.27l-6.1 2.21 2.02 5.43L1 21.27l3.09-6.26L12 2z" />
      </svg>
    )
  }
  for (let i = filled; i < count; i++) {
    stars.push(
      <svg
        key={count + i}
        className="text-gold-400 fill-current opacity-40 w-4 h-4"
        viewBox="0 0 24 24"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5.43 2.17 2.18 5.43L12 17.27l-6.1 2.21 2.02 5.43L1 21.27l3.09-6.26L12 2z" />
      </svg>
    )
  }
  return <span className="flex">{stars}</span>
}