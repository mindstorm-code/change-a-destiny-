/** The clay marker that numbers a step, on the home page and on each step's own page. */
export function StepMark({ n }: { n: number }) {
  return (
    <p className="mb-4 inline-block rounded-full bg-clay px-4 py-1 font-display text-xl font-semibold leading-snug text-white">
      Step {n}
    </p>
  );
}
