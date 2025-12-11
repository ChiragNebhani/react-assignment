const Loader = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Navbar Skeleton */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm p-6 mb-8 animate-pulse">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 bg-gradient-to-br from-blue-200 to-indigo-300 rounded-xl"></div>
              <div>
                <div className="h-6 bg-gray-200 rounded-lg w-32 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-48"></div>
              </div>
            </div>
            <div className="h-10 bg-gray-200 rounded-xl w-24"></div>
          </div>
        </div>

        {/* Stats Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm p-6 animate-pulse">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 bg-blue-100 rounded-xl"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Search Skeleton */}
        <div className="mb-6 animate-pulse">
          <div className="h-14 bg-white rounded-2xl shadow-sm"></div>
        </div>

        {/* Table Skeleton with Shimmer Effect */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <div className="min-w-full">
              {/* Table Header */}
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200 p-4">
                <div className="flex gap-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="h-5 bg-gray-200 rounded-lg flex-1 animate-shimmer"></div>
                  ))}
                </div>
              </div>
              {/* Table Rows with Shimmer */}
              {[1, 2, 3, 4, 5, 6, 7, 8].map((row) => (
                <div 
                  key={row} 
                  className={`border-b border-gray-100 p-4 ${row % 2 === 0 ? 'bg-gray-50/50' : 'bg-white'}`}
                >
                  <div className="flex gap-4">
                    {[1, 2, 3, 4, 5].map((col) => (
                      <div 
                        key={col} 
                        className="h-5 bg-gray-200 rounded flex-1 animate-shimmer"
                        style={{ animationDelay: `${col * 0.1}s` }}
                      ></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pagination Skeleton */}
        <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 px-6 py-4">
          <div className="flex justify-between items-center animate-pulse">
            <div className="h-5 bg-gray-200 rounded w-32"></div>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-10 w-10 bg-gray-200 rounded-xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }
        .animate-shimmer {
          background: linear-gradient(
            90deg,
            #e5e7eb 0%,
            #f3f4f6 50%,
            #e5e7eb 100%
          );
          background-size: 1000px 100%;
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default Loader;
