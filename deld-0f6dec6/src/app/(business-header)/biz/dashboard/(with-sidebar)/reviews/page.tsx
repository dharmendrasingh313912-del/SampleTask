async function ReviewsPage() {
  return (
    <div data-testid="reviews-page">
      <h2 className="text-2xl font-semibold">Reviews</h2>
      <p className="mt-4 text-gray-600" data-testid="reviews-empty-state">
        No reviews yet.
      </p>
    </div>
  );
}

export default ReviewsPage;
