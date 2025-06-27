import React, { useState } from "react";

interface RatingFormProps {
  storeId: string | number;
  onSuccess?: () => void;
}

const RatingForm = ({ storeId, onSuccess }: RatingFormProps) => {
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) {
      setError("You must be logged in to submit a rating.");
      setLoading(false);
      return;
    }
    try {
      const res = await fetch("/api/ratings/store", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ store_id: String(storeId), rating, comment }),
      });
      if (!res.ok) throw new Error("Failed to submit rating");
      setSuccess(true);
      setRating(0);
      setComment("");
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message || "Error submitting rating");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            type="button"
            key={star}
            onClick={() => setRating(star)}
            className={
              star <= rating
                ? "text-yellow"
                : "text-gray-600"
            }
            aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
          >
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
            </svg>
          </button>
        ))}
      </div>
      <textarea
        className="w-full border rounded p-2 min-h-[60px]"
        placeholder="Leave a comment (optional)"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        maxLength={300}
      />
      <button
        type="submit"
        className="bg-orange text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        disabled={loading || rating === 0}
      >
        {loading ? "Submitting..." : "Submit Rating"}
      </button>
      {success && <p className="text-green-600">Thank you for your rating!</p>}
      {error && <p className="text-red-600">{error}</p>}
    </form>
  );
};

export default RatingForm;
