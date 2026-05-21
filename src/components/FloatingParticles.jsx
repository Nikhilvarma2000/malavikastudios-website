function FloatingParticles() {

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">

      <div className="absolute top-[10%] left-[20%] w-3 h-3 bg-yellow-400 rounded-full animate-ping"></div>

      <div className="absolute top-[40%] left-[80%] w-2 h-2 bg-white rounded-full animate-pulse"></div>

      <div className="absolute top-[70%] left-[10%] w-4 h-4 bg-yellow-400/70 rounded-full animate-bounce"></div>

      <div className="absolute top-[85%] left-[60%] w-2 h-2 bg-white rounded-full animate-ping"></div>

      <div className="absolute top-[25%] left-[50%] w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>

    </div>
  )
}

export default FloatingParticles