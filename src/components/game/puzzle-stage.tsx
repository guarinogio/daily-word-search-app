type PuzzleStageProps = {
  size: number;
};

export function PuzzleStage({ size }: PuzzleStageProps) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-slate-900/80 p-4 shadow-2xl shadow-black/20">
        <div className="aspect-square w-full rounded-[24px] border border-dashed border-cyan-400/30 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.12),_transparent_40%),linear-gradient(180deg,rgba(15,23,42,0.95),rgba(2,6,23,0.95))] p-4">        <div className="flex h-full flex-col items-center justify-center rounded-[20px] border border-white/5 bg-slate-950/70 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-cyan-300/80">
            Phase 1
          </p>
          <h2 className="mt-3 text-2xl font-bold text-white">Board stage ready</h2>
          <p className="mt-2 max-w-sm text-sm text-slate-400">
            Pixi renderer lands in Phase 2. This surface is already sized and
            positioned like the final game board.
          </p>
          <div className="mt-5 rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-sm font-medium text-amber-200">
            Grid size: {size} × {size}
          </div>
        </div>
      </div>
    </section>
  );
}