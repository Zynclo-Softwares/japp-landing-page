import GuideArticle from './GuideArticle.jsx';

export default function AiApplySafely() {
  return (
    <GuideArticle
      slug="can-ai-apply-to-jobs-for-you"
      cta={{
        title: 'Want AI to help, with you in charge?',
        text: 'Just Apply prepares each application in front of you. You approve the resume and cover letter, and it is built to ask before the final submit. Stay with it on the last page, as you should with any tool. It runs on macOS, Windows and Linux, and is free to install. Applications use paid credits.',
      }}
    >
      <p className="guide-answer">
        <strong>Short answer:</strong> yes. AI tools can write your resume and cover letter, fill in the form and, in some cases, send it.
        It’s safest when you choose the job, check every answer and make the final decision to submit. The main risks are wrong answers,
        invented experience, breaking a job site’s rules, and sharing personal data with a company you haven’t checked.
      </p>
      <p>We make Just Apply, one of these tools, so keep that in mind. The advice below applies to any of them, including ours.</p>

      <h2>What AI can do well</h2>
      <ul>
        <li>Find what a job post cares about most</li>
        <li>Reword your real experience to match it</li>
        <li>Draft a cover letter for you to edit</li>
        <li>Copy your details into long forms</li>
        <li>Keep a record of what you sent</li>
      </ul>

      <h2>What can go wrong</h2>
      <h3>It gives a wrong answer in your name</h3>
      <p>
        Questions about visas, salary, notice period or years of experience can decide whether you’re considered. An AI may guess when
        it isn’t sure. The employer sees that as your answer, not the tool’s.
      </p>
      <h3>It invents something</h3>
      <p>
        AI can add a skill, a number or a result you never mentioned. If it reaches an interview or a background check, you have to explain
        it. Compare each draft with your real history.
      </p>
      <h3>It breaks the site’s rules</h3>
      <p>
        Some job sites limit automation. LinkedIn, for example, <a href="https://www.linkedin.com/help/linkedin/answer/a1341387" rel="noopener">says
        it doesn’t allow third-party tools that automate activity on its site</a>, and accounts that use them can be restricted. That applies to
        any automated tool, including Just Apply. A safer route is to find the job there, then apply on the employer’s own website.
      </p>
      <h3>It sends too much, too fast</h3>
      <p>
        Hundreds of applications to jobs that don’t fit won’t help you much, and you won’t remember what you said when someone calls.
        Fewer, better matched applications are easier to follow up.
      </p>
      <h3>It holds a lot of your personal data</h3>
      <p>
        A resume has your name, phone number, address and work history. Before you upload it, find out where it’s stored, which AI companies
        receive it, and how to delete it. If a tool doesn’t say, ask.
      </p>

      <h2>A safe way to use it</h2>
      <ul>
        <li><strong>Choose the jobs yourself.</strong> Only apply where you’d accept an interview.</li>
        <li><strong>Give it true, complete information.</strong> Gaps are where guesses happen.</li>
        <li><strong>Read every document.</strong> Remove anything you couldn’t explain out loud.</li>
        <li><strong>Check the form before it’s sent.</strong> Look hardest at the yes or no questions.</li>
        <li><strong>Watch the first few applications closely.</strong> You’ll soon learn where the tool makes mistakes.</li>
        <li><strong>Keep a copy.</strong> Save the resume and answers with the job link.</li>
      </ul>

      <h2>Common questions</h2>
      <h3>Can employers tell that I used AI?</h3>
      <p>
        Sometimes. Generic wording, facts that don’t match and answers that miss the question all give it away. Editing the text so it sounds
        like you, with real details, makes it a better application either way.
      </p>
      <h3>Is it cheating to use AI for job applications?</h3>
      <p>
        Using it to present your real experience clearly is similar to asking a friend to edit your resume. Using it to claim things that
        aren’t true is dishonest. Some employers have their own rules about AI, especially for tests and written tasks, so follow those.
      </p>
      <h3>Which tools let me review before sending?</h3>
      <p>
        Several do, and some don’t. See who submits what in our <a href="/guides/ai-job-application-tools-compared/">comparison of AI job application tools</a>.
      </p>
    </GuideArticle>
  );
}
