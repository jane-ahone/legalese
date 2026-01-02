export default function LoadingPage() {
  return (
    <div
      className="min-h-screen bg-[#1a1a1a] flex items-center justify-center px-4 sm:px-6 lg:px-8"
      role="status"
      aria-live="polite"
      aria-label="Loading legal resources"
    >
      <div className="text-center max-w-4xl w-full">
        {/* Logo */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light italic tracking-tight text-white mb-6 sm:mb-8">
          Legalese
        </h1>

        {/* Loading text */}
        <p className="text-gray-400 text-base sm:text-lg md:text-xl tracking-wide mb-8 sm:mb-12 px-4">
          ...
        </p>

        {/* Loading animation */}
        <div
          className="flex items-center justify-center space-x-2 sm:space-x-3 mb-8"
          aria-hidden="true"
        >
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full animate-pulse"></div>
          <div
            className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full animate-pulse"
            style={{ animationDelay: "0.2s" }}
          ></div>
          <div
            className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full animate-pulse"
            style={{ animationDelay: "0.4s" }}
          ></div>
        </div>

        {/* Screen reader only text */}
        <span className="sr-only">Loading, please wait...</span>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.3;
            transform: scale(0.8);
          }
        }
        
        .animate-pulse {
          animation: pulse 1.5s ease-in-out infinite;
        }
        
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border-width: 0;
        }
      `}</style>
    </div>
  );
}
