const steps = [
  ['See a job. Tell the agent.', 'No URL needed. It sees your screen.'],
  ['The agent researches the company.', 'It reads the job post, site, news and team page.'],
  ['Review your tailored documents.', 'Your resume and cover letter, in your template.'],
];

export default function JustApplyCard3D() {
  return (
    <div className="group w-full max-w-[26rem] [perspective:75rem]">
      <div className="rounded-3xl bg-[#fffdf8] p-5 text-[#211d14] shadow-[12px_12px_0_#ffbf27,0_24px_40px_-12px_#0003] ring-1 ring-black/10 motion-safe:transition-transform motion-safe:duration-300 sm:p-9 lg:[transform:rotateY(-12deg)_rotateX(3deg)] motion-safe:lg:group-hover:[transform:rotateY(0deg)]">
        <p className="mb-6 text-lg font-black text-[#895000]">Just Apply</p>
        <ol className="space-y-6">
          {steps.map(([title, subtitle], i) => (
            <li key={title} className="flex items-start gap-3">
              <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-primary font-black sm:size-10">{i + 1}</span>
              <div>
                <p className="font-extrabold leading-tight sm:text-lg">{title}</p>
                <p className="mt-1 text-sm text-[#605b50]">{subtitle}</p>
              </div>
            </li>
          ))}
        </ol>
        <dl className="mt-7 grid grid-cols-3 gap-2 border-t border-black/15 pt-5">
          {[['20×', 'faster'], ['0', 'tabs open'], ['1', 'window']].map(([value, label]) => (
            <div className="flex flex-col-reverse" key={label}>
              <dt className="text-sm text-[#605b50]">{label}</dt>
              <dd className="text-2xl font-black text-[#895000] sm:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
