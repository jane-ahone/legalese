"use client";

interface Props {
  variant?: string;
  showSearch?: boolean;
}

const SearchResultsSkeleton = ({
  variant = "grid",
  showSearch = false,
}: Props) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-neutral-50 to-zinc-100">
      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;600;700&family=DM+Sans:wght@400;500;600&display=swap");

        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        @keyframes pulse-soft {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.65;
          }
        }

        @keyframes slide-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .skeleton-base {
          background: linear-gradient(
            90deg,
            #e5e5e5 0%,
            #f0f0f0 20%,
            #f8f8f8 40%,
            #f0f0f0 60%,
            #e5e5e5 100%
          );
          background-size: 1000px 100%;
          animation: shimmer 2.5s infinite linear;
          border-radius: 8px;
        }

        .skeleton-accent {
          background: linear-gradient(
            90deg,
            #d1d1d1 0%,
            #dfdfdf 20%,
            #ebebeb 40%,
            #dfdfdf 60%,
            #d1d1d1 100%
          );
          background-size: 1000px 100%;
          animation: shimmer 2.5s infinite linear;
        }

        .card-animate {
          animation: slide-in-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }

        .fade-animate {
          animation: fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }

        .pulse-animate {
          animation: pulse-soft 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        * {
          font-family:
            "DM Sans",
            -apple-system,
            BlinkMacSystemFont,
            sans-serif;
        }

        .font-serif {
          font-family: "Crimson Pro", Georgia, serif;
        }
      `}</style>

      {/* Search Modal Skeleton */}
      {showSearch && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 fade-animate"
          style={{ animationDelay: "0s" }}
        >
          <div className="min-h-screen p-4 flex items-start justify-center pt-20">
            <div
              className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl overflow-hidden card-animate"
              style={{ animationDelay: "0.1s" }}
            >
              {/* Search Header */}
              <div className="p-6 border-b border-neutral-100">
                <div className="flex items-center gap-4">
                  <div className="skeleton-base h-6 w-32"></div>
                  <div className="flex-1"></div>
                  <div className="skeleton-base h-8 w-8 rounded-full"></div>
                  <div className="skeleton-base h-8 w-8 rounded-full"></div>
                  <div className="skeleton-base h-8 w-16 rounded-lg"></div>
                </div>
              </div>

              {/* Search Results Header */}
              <div className="p-6 border-b border-neutral-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="skeleton-accent h-7 w-56 rounded-lg"></div>
                  <div className="skeleton-base h-5 w-32 rounded-full"></div>
                </div>
                <div className="skeleton-base h-12 w-full rounded-xl"></div>
              </div>

              {/* Filter Pills */}
              <div className="px-6 py-4 flex gap-2 border-b border-neutral-100">
                <div className="skeleton-base h-8 w-28 rounded-full"></div>
                <div className="skeleton-base h-8 w-32 rounded-full"></div>
              </div>

              {/* Search Results */}
              <div className="p-6 space-y-4 max-h-96 overflow-hidden">
                {[...Array(2)].map((_, i) => (
                  <div
                    key={i}
                    className="border border-neutral-200 rounded-2xl p-6"
                  >
                    <div className="skeleton-base h-5 w-28 rounded-full mb-3"></div>
                    <div className="skeleton-accent h-7 w-32 rounded-lg mb-2"></div>
                    <div className="skeleton-base h-5 w-48 rounded mb-4"></div>
                    <div className="space-y-2 mb-4">
                      <div className="skeleton-base h-4 w-full rounded"></div>
                      <div className="skeleton-base h-4 w-full rounded"></div>
                      <div className="skeleton-base h-4 w-2/3 rounded"></div>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-neutral-100">
                      <div className="space-y-2">
                        <div className="skeleton-base h-4 w-40 rounded"></div>
                        <div className="skeleton-base h-4 w-32 rounded"></div>
                      </div>
                      <div className="skeleton-base h-10 w-20 rounded-lg pulse-animate"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="p-4 sm:p-6 lg:p-12">
        {/* Header with Logo */}
        <div
          className="max-w-7xl mx-auto mb-8 lg:mb-12 card-animate"
          style={{ animationDelay: "0s" }}
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="skeleton-accent h-10 w-10 sm:h-12 sm:w-12 rounded-xl"></div>
            <div className="flex-1">
              <div className="skeleton-accent h-6 sm:h-8 w-32 sm:w-48 rounded-lg mb-2"></div>
              <div className="skeleton-base h-3 sm:h-4 w-24 sm:w-32 rounded"></div>
            </div>
          </div>
        </div>

        {/* Search Bar (Grid View Only) */}
        {variant === "grid" && (
          <div
            className="max-w-7xl mx-auto mb-6 lg:mb-8 card-animate"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="skeleton-base h-12 sm:h-14 w-full rounded-2xl"></div>
          </div>
        )}

        {/* Article Grid */}
        {variant === "grid" && (
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[...Array(6)].map((_, index) => (
              <ArticleCardSkeleton key={index} index={index} />
            ))}
          </div>
        )}

        {/* List View */}
        {variant === "list" && (
          <div className="max-w-4xl mx-auto space-y-4">
            {[...Array(4)].map((_, index) => (
              <ArticleListSkeleton key={index} index={index} />
            ))}
          </div>
        )}
      </div>

      {/* Decorative Background Elements */}
      <div
        className="fixed top-20 right-10 lg:right-20 w-48 h-48 lg:w-64 lg:h-64 bg-neutral-200/20 rounded-full blur-3xl pulse-animate pointer-events-none"
        style={{ animationDelay: "0s" }}
      ></div>
      <div
        className="fixed bottom-20 left-10 lg:left-20 w-64 h-64 lg:w-96 lg:h-96 bg-stone-200/20 rounded-full blur-3xl pulse-animate pointer-events-none"
        style={{ animationDelay: "1.2s" }}
      ></div>
    </div>
  );
};

// Article Card Skeleton Component
const ArticleCardSkeleton = ({ index }: { index: number }) => {
  return (
    <div
      className="card-animate bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-neutral-200/60 hover:shadow-lg transition-all duration-300"
      style={{ animationDelay: `${0.15 + index * 0.08}s` }}
    >
      {/* Badge */}
      <div className="mb-4">
        <div className="skeleton-base h-5 sm:h-6 w-28 sm:w-32 rounded-full"></div>
      </div>

      {/* Article Number */}
      <div className="mb-2">
        <div className="skeleton-accent h-7 sm:h-8 w-24 sm:w-28 rounded-lg font-serif"></div>
      </div>

      {/* Title */}
      <div className="mb-4">
        <div className="skeleton-base h-5 sm:h-6 w-32 sm:w-40 rounded"></div>
      </div>

      {/* Description Lines */}
      <div className="mb-6 space-y-2">
        <div className="skeleton-base h-3.5 sm:h-4 w-full rounded"></div>
        <div className="skeleton-base h-3.5 sm:h-4 w-full rounded"></div>
        <div className="skeleton-base h-3.5 sm:h-4 w-4/5 rounded"></div>
      </div>

      {/* Spacer for consistent height */}
      <div className="flex-1 min-h-4 sm:min-h-8"></div>

      {/* Penalties Section */}
      <div className="mb-6 space-y-3 pt-4 border-t border-neutral-100">
        <div className="flex justify-between items-center">
          <div className="skeleton-base h-3.5 sm:h-4 w-10 sm:w-12 rounded"></div>
          <div className="skeleton-accent h-4 sm:h-5 w-28 sm:w-32 rounded font-semibold"></div>
        </div>
        <div className="flex justify-between items-center">
          <div className="skeleton-base h-3.5 sm:h-4 w-12 sm:w-16 rounded"></div>
          <div className="skeleton-accent h-4 sm:h-5 w-20 sm:w-24 rounded"></div>
        </div>
      </div>

      {/* Button */}
      <div className="skeleton-accent h-10 sm:h-11 w-20 sm:w-24 rounded-lg pulse-animate"></div>
    </div>
  );
};

// Article List Skeleton Component
const ArticleListSkeleton = ({ index }: { index: number }) => {
  return (
    <div
      className="card-animate bg-white rounded-2xl p-6 shadow-sm border border-neutral-200/60"
      style={{ animationDelay: `${0.1 + index * 0.1}s` }}
    >
      <div className="flex flex-col sm:flex-row gap-6">
        <div className="flex-1">
          <div className="skeleton-base h-6 w-32 rounded-full mb-4"></div>
          <div className="skeleton-accent h-8 w-28 rounded-lg mb-2"></div>
          <div className="skeleton-base h-6 w-40 rounded mb-4"></div>
          <div className="space-y-2">
            <div className="skeleton-base h-4 w-full rounded"></div>
            <div className="skeleton-base h-4 w-full rounded"></div>
            <div className="skeleton-base h-4 w-3/4 rounded"></div>
          </div>
        </div>
        <div className="flex flex-row sm:flex-col gap-4 sm:gap-3 sm:min-w-[180px]">
          <div className="flex-1 sm:flex-none">
            <div className="skeleton-base h-4 w-16 rounded mb-2"></div>
            <div className="skeleton-accent h-5 w-32 rounded"></div>
          </div>
          <div className="flex-1 sm:flex-none">
            <div className="skeleton-base h-4 w-16 rounded mb-2"></div>
            <div className="skeleton-accent h-5 w-24 rounded"></div>
          </div>
          <div className="skeleton-accent h-11 w-24 rounded-lg pulse-animate"></div>
        </div>
      </div>
    </div>
  );
};

export default SearchResultsSkeleton;
