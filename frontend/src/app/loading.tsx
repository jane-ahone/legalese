export default function LoadingPage() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center">
      <div className="text-center">
        {/* Logo */}
        <h1 className="text-8xl font-light italic tracking-tight text-white mb-8">
          Legalese
        </h1>
        {/* Loading text */}
        <p className="text-gray-400 text-xl tracking-wide mb-12">
          Loading legal resources...
        </p>

        {/* Loading animation */}
        <div className="flex items-center justify-center space-x-2  mb-8">
          <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
          <div
            className="w-3 h-3 bg-white rounded-full animate-pulse"
            style={{ animationDelay: "0.2s" }}
          ></div>
          <div
            className="w-3 h-3 bg-white rounded-full animate-pulse"
            style={{ animationDelay: "0.4s" }}
          ></div>
        </div>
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
      `}</style>
    </div>
  );
}
