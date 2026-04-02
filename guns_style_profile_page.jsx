export default function ProfileLandingPage() {
  const links = [
    { label: "Facebook", value: "facebook.com/yourname", href: "#" },
    { label: "TikTok", value: "tiktok.com/@yourname", href: "#" },
    { label: "Instagram", value: "instagram.com/yourname", href: "#" },
    { label: "Discord", value: "yourdiscord", href: "#" },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      <div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=1600&q=80')",
        }}
      />

      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 backdrop-blur-xl" />

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-[32px] border border-white/15 bg-white/10 backdrop-blur-2xl shadow-2xl p-6 md:p-8">
          <div className="flex flex-col items-center text-center">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80"
              alt="avatar"
              className="w-28 h-28 rounded-full object-cover border-4 border-white/20 shadow-lg"
            />

            <h1 className="mt-4 text-3xl font-bold tracking-tight">Linh Nguyen</h1>
            <p className="mt-2 text-sm text-white/70">@linh_nguyen</p>
            <p className="mt-4 text-sm leading-6 text-white/85 max-w-xs">
              welcome to my profile — all my socials, music and contact links are here.
            </p>

            <div className="mt-6 w-full rounded-2xl bg-black/35 border border-white/10 p-4 text-left">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-lg">
                  ♪
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">Your Favorite Song</p>
                  <p className="text-xs text-white/60 truncate">Artist Name</p>
                </div>
                <button className="px-4 py-2 rounded-xl bg-white text-black text-sm font-semibold hover:opacity-90 transition">
                  Play
                </button>
              </div>
            </div>

            <div className="mt-6 w-full space-y-3">
              {links.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/8 hover:bg-white/14 transition px-4 py-4"
                >
                  <div className="text-left">
                    <p className="font-semibold">{item.label}</p>
                    <p className="text-sm text-white/60">{item.value}</p>
                  </div>
                  <div className="text-white/60 group-hover:text-white transition text-xl">→</div>
                </a>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3 text-xs text-white/55">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10">
                UID 1112873
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10">
                Views 53
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
