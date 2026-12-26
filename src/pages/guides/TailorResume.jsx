import GuideArticle from './GuideArticle.jsx';

export default function TailorResume() {
  return (
    <GuideArticle
      slug="tailor-resume-to-job-post"
      cta={{
        title: 'Want help doing this for every job?',
        text: 'Just Apply is our desktop app for macOS, Windows and Linux. It reads the job post, researches the company, and writes a tailored resume and cover letter in your own template. You review both before anything is sent. It is free to install, and applications use paid credits.',
      }}
    >
      <p className="guide-answer">
        <strong>Short answer:</strong> find the three to five things the job post cares about most, then rewrite your summary,
        skills and most relevant bullets to prove you have done them. Use the same terms as the post where they are true,
        and move the strongest evidence to the top.
      </p>
      <p>You don’t need to start from scratch each time. Most of your resume stays the same, and the changes go where a recruiter looks first.</p>

      <h2>1. Keep one master resume</h2>
      <p>
        Make a private document with every role, project, result and skill you might ever use. It can be as long as you like,
        because nobody else sees it. For each job, you pick from it instead of trying to remember what you did three years ago.
      </p>

      <h2>2. Pull the priorities out of the job post</h2>
      <p>Read the post twice and mark:</p>
      <ul>
        <li><strong>Must-haves:</strong> anything under “requirements” or “what you’ll need”.</li>
        <li><strong>Repeated ideas:</strong> if “stakeholders” appears three times, it matters.</li>
        <li><strong>The first few responsibilities:</strong> these are often the core of the job.</li>
        <li><strong>Exact tool names:</strong> such as Figma, Salesforce or PostgreSQL.</li>
      </ul>
      <p>Cut that down to three to five priorities. Everything you change next should support one of them.</p>

      <h2>3. Match each priority to real evidence</h2>
      <p>
        Next to each priority, write the best proof you have from your master resume. If you have none, leave it as a gap.
        Never add a skill you don’t have, because you may be asked about it in the interview.
      </p>

      <h2>4. Rewrite the parts that matter most</h2>
      <ul>
        <li><strong>Summary:</strong> two or three lines that name the role and your two strongest matches.</li>
        <li><strong>Skills:</strong> put the ones the post asks for first, and remove ones that don’t help.</li>
        <li><strong>Recent roles:</strong> move the most relevant bullets to the top and rewrite them around the priorities.</li>
      </ul>
      <p>A useful pattern for a bullet is what you did, how you did it, and what changed because of it.</p>

      <h3>Example: before and after</h3>
      <p>This is a made-up example. The job post says:</p>
      <blockquote>
        “You’ll own onboarding for new customers, work with product and support teams, and use data to reduce early churn.”
      </blockquote>
      <dl className="guide-compare">
        <div>
          <dt>Before</dt>
          <dd>Responsible for helping customers and answering questions about the product.</dd>
        </div>
        <div>
          <dt>After</dt>
          <dd>
            Owned onboarding for 40 new customers a quarter. Used product usage data to spot accounts at risk of early churn,
            and worked with product and support to fix the two most common setup problems.
          </dd>
        </div>
      </dl>
      <p>
        The job is the same, but the second version answers the post directly: ownership, onboarding, teamwork, data and churn.
        Use your own real numbers. If you don’t have one, describe the result in words instead of guessing.
      </p>

      <h2>5. Use the post’s words, without stuffing keywords</h2>
      <p>
        Many employers use an applicant tracking system (ATS) to store and search applications. If the post says “project
        management” and you wrote “ran projects”, use their term when it’s accurate. Once or twice in context is enough.
        Pasting in the whole job post, or hiding keywords in white text, looks dishonest to anyone who finds it.
      </p>

      <h2>6. Keep your design, but make it easy to read</h2>
      <p>You can tailor the words without giving up a layout you like. To keep it readable for both people and software:</p>
      <ul>
        <li>Use clear headings such as “Experience”, “Education” and “Skills”.</li>
        <li>Keep your name, contact details and job titles as real text, not as part of an image.</li>
        <li>Be careful with complex columns and tables, which some systems read in the wrong order.</li>
        <li>Send the file type the employer asks for.</li>
      </ul>
      <p>
        A quick test: open the PDF, select all the text, and paste it into a plain text editor. If the order makes sense there,
        software has a much better chance of reading it correctly.
      </p>

      <h2>Checklist before you send it</h2>
      <ul>
        <li>The top third of the page shows your best match for this job.</li>
        <li>Each of the three to five priorities has evidence, or is a gap you’re ready to talk about.</li>
        <li>Every claim is true, and you could explain it in an interview.</li>
        <li>The company name and job title are right everywhere.</li>
        <li>You saved a copy with the company name, so you know which version you sent.</li>
      </ul>

      <h2>Common questions</h2>
      <h3>Do I need to tailor my resume for every job?</h3>
      <p>
        For jobs you really want, yes. If you’re applying to many similar roles, make one strong version for that type of role,
        then adjust the summary, skills and top bullets for each post.
      </p>
      <h3>Can I use AI to tailor my resume?</h3>
      <p>
        Yes, as long as you check the result. AI is good at finding priorities and rewording bullets, but it can also invent
        details. Give it your real experience, compare every line with your master resume, and remove anything that isn’t true.
      </p>
      <h3>Should I change my job titles to match the post?</h3>
      <p>
        No. Keep your official title, since employers may check it. If it’s unclear, add a plain description next to it, such as
        “Associate II (customer onboarding)”.
      </p>
    </GuideArticle>
  );
}
