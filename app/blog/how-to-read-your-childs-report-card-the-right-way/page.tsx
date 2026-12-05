import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { getPost } from "@/lib/posts";

const post = getPost("how-to-read-your-childs-report-card-the-right-way")!;

export const metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${post.slug}`,
  image: post.image,
  article: true,
  keywords: [
    "how to read a report card",
    "understanding child report card marks",
    "report card discussion with child",
    "what to do after bad marks",
    "parent teacher meeting report card",
    "school in Eluru",
  ],
});

const faqs = [
  {
    question: "How should I react to a bad report card?",
    answer:
      "Stay calm and curious rather than angry. A report card tells you where a child needs help, not whether they are good or bad. Start by asking your child what they think happened, look for one or two patterns rather than every low mark, and agree on a small plan. Shouting teaches a child to hide the next report card; a calm conversation teaches them to work on it with you.",
  },
  {
    question: "Should I compare my child's marks with other children?",
    answer:
      "No. The only useful comparison is your child against their own earlier results. Comparing with classmates or cousins damages confidence and tells you nothing about what your child specifically needs. Focus on their own progress and effort over time.",
  },
  {
    question: "What questions should I ask the teacher about a report card?",
    answer:
      "Ask what the marks look like in class day to day, whether the issue is understanding, attention or completing work, what one thing would help most at home, and how you and the teacher can check in again. Specific questions get specific answers that you can act on.",
  },
];

export default function Page() {
  return (
    <ArticleLayout slug={post.slug}>
      <JsonLd data={faqSchema(faqs)} />

      <p>
        A report card arrives home and, for a few minutes, the whole house holds its breath.
        Parents scan for the lowest number, children wait for the reaction. It doesn&rsquo;t
        have to be this way. Read well, a report card is one of the most useful conversations
        you can have with your child all year.
      </p>
      <p>
        Here is how to read it so it helps, rather than hurts.
      </p>

      <h2>First, read it before your child sees your face</h2>
      <p>
        Your child watches your expression more closely than the marks. Take a quiet moment to
        look through the card on your own first. That small pause lets you respond to the whole
        picture instead of reacting to a single surprising number.
      </p>

      <h2>Look for patterns, not just the lowest mark</h2>
      <p>
        One low score in one subject is just that. A pattern &mdash; several subjects slipping,
        or the same subject falling term after term &mdash; is the real signal. Ask yourself:
        is this about understanding the subject, about attention in class, or about finishing
        and submitting work? Each of those needs a very different response.
      </p>

      <h2>Read the teacher&rsquo;s comments carefully</h2>
      <p>
        The numbers tell you what happened; the comments often tell you why. Words like
        &ldquo;capable but distracted&rdquo; or &ldquo;improving steadily&rdquo; are small
        windows into your child&rsquo;s day. If a comment isn&rsquo;t clear, that&rsquo;s
        exactly what the next{" "}
        <Link href="/blog/making-the-most-of-parent-teacher-meetings">
          parent-teacher meeting
        </Link>{" "}
        is for.
      </p>

      <h2>Talk with your child, not at them</h2>
      <p>
        Begin with a question, not a verdict: &ldquo;How do you feel about this one?&rdquo;
        You&rsquo;ll often find your child already knows where they struggled. When they feel
        heard rather than judged, they&rsquo;re far more willing to work on the problem with
        you.
      </p>
      <blockquote>
        A report card is a conversation starter, not a final verdict. It shows where to help
        next &mdash; nothing more, nothing less.
      </blockquote>

      <h2>Praise effort, then make a small plan</h2>
      <ul>
        <li><strong>Notice the good.</strong> Improvement in even one subject, or honest effort, deserves to be named first.</li>
        <li><strong>Pick one or two focus areas.</strong> Trying to fix everything at once fixes nothing.</li>
        <li><strong>Agree on something doable.</strong> Twenty focused minutes a day beats a dramatic new timetable that collapses by the weekend.</li>
        <li><strong>Mind the stress.</strong> If marks are weighing on your child, our guide to{" "}
          <Link href="/blog/helping-children-handle-exam-stress">handling exam stress</Link>{" "}
          will help.</li>
      </ul>

      <h2>Remember what a report card is not</h2>
      <p>
        It is not a measure of your child&rsquo;s worth, their intelligence, or their future.
        Plenty of children who found one year hard went on to do beautifully once the right
        support arrived. Keep the long view.
      </p>
      <p>
        At SREE SREE, we see report cards as a shared tool between home and school. If
        you&rsquo;d like to talk through your child&rsquo;s progress with a teacher,{" "}
        <Link href="/contact">reach out to us</Link> &mdash; we&rsquo;ll make the time.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>How should I react to a bad report card?</h3>
      <p>
        Calmly and with curiosity. Ask your child what happened, look for patterns, and agree
        on one small plan. A calm response keeps the next report card honest.
      </p>
      <h3>Should I compare my child&rsquo;s marks with others?</h3>
      <p>
        No &mdash; compare your child only with their own past results. Comparison with others
        harms confidence and reveals nothing useful.
      </p>
      <h3>What should I ask the teacher?</h3>
      <p>
        Whether the issue is understanding, attention or completing work, what one thing would
        help most at home, and how you can check in again together.
      </p>
    </ArticleLayout>
  );
}
