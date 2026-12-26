import GuideArticle from './GuideArticle.jsx';

// Checked on 26 December 2026. Recheck every row, and update the date in lib/guides.js, when editing.
const tools = [
  ['Just Apply', 'Researches the company, writes your documents in your own design and fills in the form', 'Asks for your approval first', 'Free to install. Credit packs from $6.24, or Pro at $19.99 a month'],
  ['Simplify Copilot', 'Browser extension that fills in forms from your profile', 'You', 'Free'],
  ['Simplify Autopilot', 'Tailors your resume, answers questions and applies to supported jobs you pick', 'The tool, with no review step', 'Part of Simplify+, $39.99 a month'],
  ['Jobscan Auto Apply', 'Finds matching jobs and prepares each application', 'Only after you approve it', '2 credits a month with Premium, then from $8.50 for 5. One credit per job'],
  ['JobCopilot', 'Applies each day to jobs that match your filters', 'The tool, or you can save applications for review', 'From $0.93 a day'],
  ['LazyApply', 'Applies in volume on sites such as Indeed and Greenhouse', 'The tool. Its site doesn’t describe a review step', '$99 to $999 a year, for 15 to 1,500 applications a day'],
  ['LoopCV', 'Scans job boards and applies to matching roles', 'The tool', 'Free plan, with paid plans for more applications'],
  ['Huntr', 'Tracks jobs, tailors resumes and fills in forms with an extension', 'You', 'Free plan. Pro is $40 a month'],
  ['Teal', 'Builds tailored resumes and tracks jobs', 'You. It doesn’t apply for you', 'Free plan. Teal+ is $13 a week'],
];

const sources = [
  ['Simplify Copilot and Autopilot', 'https://simplify.jobs/copilot'],
  ['Simplify help center', 'https://help.simplify.jobs/'],
  ['Jobscan Auto Apply', 'https://www.jobscan.co/auto-apply'],
  ['JobCopilot pricing', 'https://jobcopilot.com/pricing/'],
  ['LazyApply pricing', 'https://lazyapply.com/pricing'],
  ['LoopCV pricing', 'https://www.loopcv.pro/pricing/'],
  ['Huntr pricing', 'https://huntr.co/pricing'],
  ['Teal pricing', 'https://www.tealhq.com/pricing'],
];

export default function CompareTools() {
  return (
    <GuideArticle
      slug="ai-job-application-tools-compared"
      cta={{
        title: 'Think Just Apply is the right fit?',
        text: 'It is free to install on macOS, Windows and Linux, and applications use paid credits. Watch the preview to see one application go from job post to ready to submit.',
      }}
    >
      <p className="guide-answer">
        <strong>Short answer:</strong> choose by how much control you want. Simplify Copilot is a strong free choice if you’re happy to
        press submit yourself. LazyApply and LoopCV are built for volume. Jobscan Auto Apply and Just Apply prepare the application and
        wait for your approval. Just Apply is the one we built to also write your documents in a design you bring.
      </p>
      <p>
        <strong>We make Just Apply, so we’re not neutral.</strong> We checked the other tools’ features and prices on 26 December 2026,
        using their own websites wherever we could, and we say below when another tool is the better choice. We compared what each company
        publishes. We haven’t tested every tool ourselves.
      </p>

      <h2>The tools side by side</h2>
      <div className="guide-table" role="region" aria-label="AI job application tools compared" tabIndex={0}>
        <table>
          <thead>
            <tr><th scope="col">Tool</th><th scope="col">What it does</th><th scope="col">Who submits?</th><th scope="col">Price (USD)</th></tr>
          </thead>
          <tbody>
            {tools.map(([name, what, who, price]) => (
              <tr key={name}><th scope="row">{name}</th><td>{what}</td><td>{who}</td><td>{price}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Three kinds of tool</h2>
      <h3>Autofill: you stay at the keyboard</h3>
      <p>
        Simplify Copilot and Huntr’s extension fill in the repetitive fields, and you check the form and send it. This is cheap or free,
        and you see everything. You still open each job and handle whatever the extension can’t fill.
      </p>
      <h3>Auto-apply: the tool sends it for you</h3>
      <p>
        Simplify Autopilot, LazyApply, LoopCV and JobCopilot can submit applications without you being there. That saves the most time.
        The trade-off is that a wrong answer about salary, work permits or notice period can go out before you see it. If you use one,
        look for a review setting. JobCopilot lists one on both of its plans.
      </p>
      <h3>Approve first: the tool prepares, you decide</h3>
      <p>
        Jobscan Auto Apply and Just Apply do the work up to the last step, then ask you. You’ll send fewer applications than with a volume
        tool, but you know what each one says.
      </p>

      <h2>How Just Apply is different</h2>
      <ul>
        <li><strong>You bring the design.</strong> Upload an image of a resume or cover letter you like, and it recreates that look with your content, instead of asking you to choose from a set list of templates.</li>
        <li><strong>It works from your real experience.</strong> Documents are built from the facts in your profile. The AI is told not to invent numbers, tools or results. Still read every draft, because no AI is perfect.</li>
        <li><strong>It researches the company first.</strong> It reads the job post and the company’s site, news and team page before it writes.</li>
        <li><strong>You choose the job, on any site.</strong> It works in a browser on the page you’re looking at, not from a fixed list of job boards.</li>
        <li><strong>You watch and approve.</strong> You approve each document or send it back with feedback, and it asks before the final submit. Stay with it on unusual forms, where the last button may not be labelled clearly.</li>
      </ul>

      <h2>When another tool is the better choice</h2>
      <ul>
        <li><strong>You want to pay nothing:</strong> use Simplify Copilot for forms, and the free plans from Teal or Huntr for tracking.</li>
        <li><strong>You want jobs found for you and approval on each one:</strong> look at Jobscan Auto Apply.</li>
        <li><strong>You want as many applications as possible:</strong> LazyApply and LoopCV are built for that. Just Apply isn’t.</li>
        <li><strong>You apply from your phone:</strong> Just Apply only runs on a computer. Simplify has an iPhone app.</li>
      </ul>

      <h2>What about using ChatGPT or Claude?</h2>
      <p>
        A general chatbot is good for improving a bullet or drafting a cover letter, and you may already have one. In a normal chat, you
        still move text between the conversation, your document and the application form. If you apply to a few jobs a month, that’s
        probably fine. A dedicated tool starts to make sense when the copying takes longer than the writing.
      </p>

      <h2>Five questions to ask before you pay</h2>
      <ul>
        <li>Can I see the full application before it’s sent?</li>
        <li>Can it add skills or results I don’t have?</li>
        <li>Does it work on the sites where I actually apply?</li>
        <li>What happens to unused credits, and can I get a refund?</li>
        <li>Where is my resume stored, and can I delete it?</li>
      </ul>

      <h2>Common questions</h2>
      <h3>What is a good alternative to Simplify?</h3>
      <p>
        It depends on what you’re missing. For approval on every application, look at Jobscan Auto Apply or Just Apply. For your own
        resume design, look at Just Apply. For tracking, look at Huntr or Teal. If free autofill is all you need, Simplify Copilot is hard to beat.
      </p>
      <h3>Is it safe to let AI apply to jobs for me?</h3>
      <p>
        It’s safer when you check each application, since your name is on it. Also read the rules of the job site you’re using, because
        some limit automated tools. Our guide on <a href="/guides/can-ai-apply-to-jobs-for-you/">letting AI apply for you</a> covers the risks.
      </p>
      <h3>Do more applications mean more interviews?</h3>
      <p>
        Not always. Volume can help if the roles really fit you. Sending the same resume to jobs that don’t match mostly adds rejections.
        Our guide on <a href="/guides/tailor-resume-to-job-post/">tailoring your resume to a job post</a> shows how to make each one count.
      </p>

      <h2>Sources</h2>
      <p>Prices and features change, so check the company’s site before you buy. The Simplify+ price comes from recent reviews that cite Simplify’s help center.</p>
      <ul>
        {sources.map(([name, href]) => <li key={href}><a href={href} rel="noopener">{name}</a></li>)}
      </ul>
    </GuideArticle>
  );
}
