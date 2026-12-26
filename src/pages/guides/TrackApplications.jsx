import GuideArticle from './GuideArticle.jsx';

const columns = [
  ['Company and role', 'Acme, Product Designer'],
  ['Job link', 'The original post'],
  ['Date applied', '12 January'],
  ['Status', 'Applied, interview, offer or closed'],
  ['Resume sent', 'acme-product-designer.pdf'],
  ['Contact', 'Recruiter’s name and email'],
  ['Next step', 'Follow up on 22 January'],
];

export default function TrackApplications() {
  return (
    <GuideArticle
      slug="track-job-applications"
      cta={{
        title: 'Rather not fill in a spreadsheet?',
        text: 'Just Apply adds each application to a tracker for you, with the job link, resume and cover letter you used. You can mark it as applied, interview or offer. It is free to install on macOS, Windows and Linux, and applications use paid credits.',
      }}
    >
      <p className="guide-answer">
        <strong>Short answer:</strong> keep one list with the company, role, job link, date, status, the resume you sent and your next step.
        Add each job as soon as you apply, save a copy of the job post, and go through the list once a week. A spreadsheet is enough to start.
      </p>

      <h2>What to write down</h2>
      <p>These seven columns cover most job searches:</p>
      <div className="guide-table guide-table-small" role="region" aria-label="Job application tracker columns" tabIndex={0}>
        <table>
          <thead><tr><th scope="col">Column</th><th scope="col">Example</th></tr></thead>
          <tbody>
            {columns.map(([name, example]) => <tr key={name}><th scope="row">{name}</th><td>{example}</td></tr>)}
          </tbody>
        </table>
      </div>
      <p>“Next step” is the one people forget, and it’s the most useful. It turns a list of old applications into things you can do today.</p>

      <h2>Save the job post, not just the link</h2>
      <p>
        Job posts often disappear once the employer stops taking applications. If you get an interview three weeks later, you’ll want to know
        what they asked for. Save the page as a PDF, or paste the text into a note, on the day you apply.
      </p>

      <h2>Keep the exact resume you sent</h2>
      <p>
        If you <a href="/guides/tailor-resume-to-job-post/">tailor your resume to each job post</a>, you’ll soon have many versions. Put the
        company and role in the file name, and keep each application’s files in one folder. Read that version again before the interview,
        because it’s the one they’ll have in front of them.
      </p>

      <h2>Use a few simple statuses</h2>
      <ul>
        <li><strong>Applied:</strong> sent, and waiting to hear back.</li>
        <li><strong>Interview:</strong> any conversation is booked or has happened.</li>
        <li><strong>Offer:</strong> you have one to consider.</li>
        <li><strong>Closed:</strong> they said no, you withdrew, or you’ve stopped waiting.</li>
      </ul>
      <p>More statuses than that usually means more updating and no better decisions.</p>

      <h2>Do a short review each week</h2>
      <ul>
        <li>Update anything that changed.</li>
        <li>Send the follow-ups that are due. If the post gave no timeline, about a week or two after applying is reasonable.</li>
        <li>Close the ones you’ve stopped waiting for.</li>
        <li>Look for patterns. If one type of role gets replies and another doesn’t, spend more time on the first.</li>
      </ul>

      <h2>Spreadsheet or app?</h2>
      <p>
        A spreadsheet is free, private and flexible. Its weakness is that you have to fill it in every time. A tracking app saves typing, and
        some save the job details for you. Huntr and Teal both have free plans, and Simplify’s tracker is free too. Our{' '}
        <a href="/guides/ai-job-application-tools-compared/">comparison of job application tools</a> covers what else they do.
      </p>

      <h2>Common questions</h2>
      <h3>How do I track applications I’ve already sent?</h3>
      <p>
        Search your email for “thank you for applying” and “application received”, and add what you find. Don’t worry about filling every
        gap. Start with the last month.
      </p>
      <h3>When should I stop waiting for a reply?</h3>
      <p>
        There’s no fixed rule. If you’ve followed up once and heard nothing for a few weeks, mark it as closed and move on. You can always
        reopen it if they write back.
      </p>
      <h3>Can I apply to two jobs at the same company?</h3>
      <p>
        Yes, if both really fit you. Give each its own row, and make sure your answers match, since the same team may see both.
      </p>
    </GuideArticle>
  );
}
