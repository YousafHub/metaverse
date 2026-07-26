// app/loading.tsx
export default function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#040407]/90 backdrop-blur-sm z-50">
      <div className="flex flex-col items-center space-y-6">
        {/* Cyber X Spinner */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-4 border-red-900/30 rounded-full" />
          <div className="absolute inset-0 border-4 border-t-red-600 border-r-red-600 rounded-full animate-spin" />
          <div className="absolute inset-2 border-4 border-t-red-400 border-r-red-400 rounded-full animate-spin animation-delay-150" />
          <div className="absolute inset-4 border-4 border-t-red-300 border-r-red-300 rounded-full animate-spin animation-delay-300" />
          
          {/* Center dot */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_20px_rgba(255,0,60,0.8)]" />
          </div>
        </div>

        <div className="flex flex-col items-center space-y-2">
          <span className="font-orbitron font-bold text-sm text-red-400 tracking-widest animate-pulse">
            CYBER OF X
          </span>
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce" />
          </div>
          <span className="font-tech-mono text-[10px] text-gray-500 tracking-[0.3em] uppercase">
            Initializing Neural Link...
          </span>
        </div>
      </div>
    </div>
  );
}