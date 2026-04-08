/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <>
      <div className="neon-trail" aria-hidden="true"></div>
      <div className="flex h-screen w-full overflow-hidden">
        {/* Main Content Area */}
        <main className="flex-1 flex flex-col relative bg-zinc-900/20 w-full">
          {/* TopAppBar Component - Centered Content */}
          <header className="flex items-center justify-center px-6 h-16 w-full fixed top-0 z-50 bg-zinc-950/60 backdrop-blur-xl font-['Inter'] tracking-tight shadow-[0_0_40px_rgba(0,115,224,0.08)]">
            <div className="w-full max-w-5xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-xl font-bold bg-gradient-to-br from-blue-300 to-blue-500 bg-clip-text text-transparent">Luminous AI</span>
                <div className="hidden md:flex items-center gap-1 bg-white/5 px-3 py-1 rounded-full">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span className="text-[10px] font-semibold text-zinc-400 uppercase tracking-tighter">Model Online</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <button className="p-2 text-zinc-400 hover:bg-white/5 rounded-full transition-colors active:scale-95 duration-100">
                    <span className="material-symbols-outlined">settings</span>
                  </button>
                  <button className="p-2 text-zinc-400 hover:bg-white/5 rounded-full transition-colors active:scale-95 duration-100">
                    <span className="material-symbols-outlined">help</span>
                  </button>
                </div>
                <div className="h-8 w-[1px] bg-white/10 mx-1"></div>
                <div className="flex items-center gap-3 cursor-pointer hover:bg-white/5 py-1 px-1 pr-3 rounded-full transition-colors">
                  <img alt="User avatar" className="w-8 h-8 rounded-full border border-white/10 shadow-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaaqXKApkVG0NYa5WHATe7EFh3iHWl0nl_w7XYPOcXix9T1sZ8V9gKYKQt4-4Jbrmd9k_dEjW0mVzS8_YEkaBTSCIrZVbUGHjDiq9e2ZAeXs1G5da8ACiBavfhWjl9mu03OD44JEKOFD2eCaAuIFTsxtjzwaUhMumjzhAROuTQqy3o1Bj31U3dCwGyoBzJ3H9vnj8OjpsLSsJcdkwQLcpZJsBHAzY8Wlo5FoKR5ReJau9202VPLZuRYx7BwISnApkwPZOJU5Ej9So"/>
                  <span className="text-sm font-medium text-zinc-300">Observer_01</span>
                </div>
              </div>
            </div>
          </header>
          {/* Conversation Area */}
          <div className="flex-1 overflow-y-auto pt-24 pb-40 px-4 md:px-8 custom-scrollbar">
            <div className="max-w-4xl mx-auto space-y-12">
              {/* Bot Message */}
              <div className="flex gap-4 group">
                <div className="w-10 h-10 rounded-2xl glass-card flex-shrink-0 flex items-center justify-center border border-white/10">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="glass-card p-6 rounded-2xl rounded-tl-none border border-white/5 text-zinc-200 leading-relaxed shadow-2xl">
                    <p className="mb-4">Greetings. I have initialized the neural observatory. How may I assist your exploration into the digital frontier today?</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                      <button className="text-left p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group">
                        <div className="text-xs font-bold text-primary mb-1 uppercase tracking-widest">Research</div>
                        <div className="text-sm text-zinc-400">Analyze current quantum encryption trends</div>
                      </button>
                      <button className="text-left p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group">
                        <div className="text-xs font-bold text-secondary mb-1 uppercase tracking-widest">Generate</div>
                        <div className="text-sm text-zinc-400">Synthesize architectural blueprints for Mars</div>
                      </button>
                    </div>
                  </div>
                  <span className="text-[10px] text-zinc-600 font-bold uppercase ml-1 block">Luminous V3.2 • Just now</span>
                </div>
              </div>
              {/* User Message */}
              <div className="flex gap-4 flex-row-reverse group">
                <div className="w-10 h-10 rounded-2xl bg-surface-container-highest flex-shrink-0 flex items-center justify-center border border-white/10">
                  <span className="material-symbols-outlined text-zinc-400">person</span>
                </div>
                <div className="flex-1 flex flex-col items-end space-y-2">
                  <div className="user-bubble p-6 rounded-2xl rounded-tr-none text-on-primary-container font-medium leading-relaxed max-w-[85%]">
                    Can you explain the difference between transformer models and recurrent neural networks in the context of large-scale language processing?
                  </div>
                  <span className="text-[10px] text-zinc-600 font-bold uppercase mr-1 block">You • 2m ago</span>
                </div>
              </div>
              {/* Bot Message */}
              <div className="flex gap-4 group">
                <div className="w-10 h-10 rounded-2xl glass-card flex-shrink-0 flex items-center justify-center border border-white/10">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="glass-card p-6 rounded-2xl rounded-tl-none border border-white/5 text-zinc-200 leading-relaxed shadow-2xl">
                    <p className="mb-4">Certainly. The core evolution from RNNs to Transformers lies in the mechanism of <span className="text-primary font-semibold">Self-Attention</span>. While RNNs process data sequentially (creating a bottleneck for long-range dependencies), Transformers process entire sequences simultaneously.</p>
                    <div className="bg-black/20 rounded-xl p-4 border border-white/5 my-4">
                      <h4 className="text-xs font-black text-secondary uppercase tracking-widest mb-2">Key Paradigm Shifts:</h4>
                      <ul className="space-y-2 text-sm text-zinc-400">
                        <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-secondary"></div> Parallelization: Drastic reduction in training time.</li>
                        <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-secondary"></div> Attention Heads: Ability to focus on multiple contextual cues at once.</li>
                        <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-secondary"></div> Positional Encoding: Maintaining sequence order without sequential processing.</li>
                      </ul>
                    </div>
                    <p>Would you like me to visualize the attention weight distribution for a sample sentence?</p>
                  </div>
                  <span className="text-[10px] text-zinc-600 font-bold uppercase ml-1 block">Luminous V3.2 • 1m ago</span>
                </div>
              </div>
            </div>
          </div>
          {/* Floating Input Bar */}
          <div className="absolute bottom-8 left-0 w-full px-4 md:px-8">
            <div className="max-w-4xl mx-auto relative group">
              {/* Ambient Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-xl opacity-50 group-focus-within:opacity-100 transition-opacity"></div>
              <div className="relative glass-card border border-white/10 rounded-full flex items-center p-2 shadow-2xl">
                <button className="p-3 text-zinc-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">attach_file</span>
                </button>
                <input className="flex-1 bg-transparent border-none focus:ring-0 text-zinc-200 placeholder:text-zinc-600 px-4 text-sm font-medium outline-none" placeholder="Direct your inquiry to the core..." type="text"/>
                <div className="flex items-center gap-2 pr-2">
                  <button className="p-3 text-zinc-400 hover:text-secondary transition-colors">
                    <span className="material-symbols-outlined">mic</span>
                  </button>
                  <button className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-on-primary shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>send</span>
                  </button>
                </div>
              </div>
              <div className="mt-4 flex justify-center gap-6">
                <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-600 uppercase tracking-widest">
                  <span className="material-symbols-outlined text-[14px]">bolt</span>
                  Low Latency Mode
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-600 uppercase tracking-widest">
                  <span className="material-symbols-outlined text-[14px]">lock</span>
                  Encrypted Stream
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
