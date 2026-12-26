import GuideArticle from './GuideArticle.jsx';

export default function WorkdayApplications() {
  return (
    <GuideArticle
      slug="fill-out-workday-applications-faster"
      cta={{
        title: 'Tired of typing the same answers?',
        text: 'Just Apply is our desktop app for macOS, Windows and Linux. It fills in application forms from your profile, including on Workday, and uploads a resume tailored to the job. You can watch it work and check the answers as it goes. It is free to install, and applications use paid credits.',
      }}
    >
      <p className="guide-answer">
        <strong>Short answer:</strong> keep one answer sheet with everything Workday asks for, use a password manager for the separate
        accounts, and start with a simple one-column resume so “Autofill with Resume” makes fewer mistakes. Then check every job title,
        employer and date before you move on.
      </p>

      <h2>Why Workday makes you start again each time</h2>
      <p>
        Workday isn’t one job site. Each employer runs its own copy, so an account at one company doesn’t work at the next. Your details
        don’t follow you either. You can’t avoid that, but you can make each round much shorter.
      </p>

      <h2>1. Make an answer sheet once</h2>
      <p>Keep these in one document, ready to copy:</p>
      <ul>
        <li><strong>Contact details:</strong> address, phone, LinkedIn and portfolio links.</li>
        <li><strong>Every job:</strong> official title, employer, location, start and end month, and a short description.</li>
        <li><strong>Education:</strong> school, degree, field and dates.</li>
        <li><strong>Common questions:</strong> right to work, visa sponsorship, notice period, salary range and willingness to relocate.</li>
        <li><strong>Skills:</strong> the exact names you want to add, since these often need typing by hand.</li>
      </ul>

      <h2>2. Let a password manager handle the accounts</h2>
      <p>
        Use the same email address everywhere, and let a password manager create and save a different password for each employer. Check
        your inbox straight after signing up, because many employers ask you to confirm your email before you can continue.
      </p>

      <h2>3. Upload a simple resume first</h2>
      <p>
        “Autofill with Resume” reads your file and guesses what goes where. Columns, tables and text boxes make wrong guesses more likely.
        If your designed resume comes out scrambled, use a plain one-column version for this step. If there’s a separate place to attach
        your resume later, add the designed version there, and remove the plain one if you don’t want both sent.
      </p>

      <h2>4. Check the fields it gets wrong</h2>
      <ul>
        <li>Job titles and employer names in each other’s boxes</li>
        <li>Two jobs joined into one, or one job split in two</li>
        <li>Missing or wrong months</li>
        <li>School names that need choosing from a list</li>
        <li>Skills and languages left empty</li>
      </ul>
      <p>If most of it is wrong, choosing “Apply Manually” and pasting from your answer sheet can be quicker than fixing it.</p>

      <h2>5. Slow down for the employer’s own questions</h2>
      <p>
        Take your time here. Questions about work permits, salary and experience can rule you out, and they change from one employer to
        the next. Read each one, even if it looks like one you answered yesterday.
      </p>

      <h2>6. Review, submit and save a record</h2>
      <p>
        Read the review page from top to bottom, and check that the right resume is attached. After you submit, save the job link, the
        date and the resume you used. Each employer shows your status on its own site, so you’ll need your own list to see everything
        together. Our guide on <a href="/guides/track-job-applications/">tracking your job applications</a> has a simple setup.
      </p>

      <h2>Common questions</h2>
      <h3>Do I need a new Workday account for every company?</h3>
      <p>Usually, yes. Accounts belong to each employer’s own site. If you apply to the same employer again, sign in to the account you already have.</p>
      <h3>Can I reuse an old application?</h3>
      <p>
        Often, at the same employer. Look for “Use My Last Application” when you start. Check it carefully, because it brings back your old
        answers too.
      </p>
      <h3>Can AI fill out Workday for me?</h3>
      <p>
        Yes. Browser extensions and apps such as Just Apply can fill in many of the fields. No tool gets every form right, so read the
        review page yourself. We cover the risks in <a href="/guides/can-ai-apply-to-jobs-for-you/">can AI apply to jobs for you?</a>
      </p>
    </GuideArticle>
  );
}
