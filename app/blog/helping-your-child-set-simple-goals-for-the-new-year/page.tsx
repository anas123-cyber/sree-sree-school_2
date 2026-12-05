import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { getPost } from "@/lib/posts";

const post = getPost("helping-your-child-set-simple-goals-for-the-new-year")!;

export const metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${post.slug}`,
  image: post.image,
  article: true,
  keywords: [
    "new year goals for children",
    "helping kids set goals",
    "new year resolutions for students",
    "goal setting for school children",
    "school in Eluru",
  ],
});

const faqs = [
  {
    question: "What kind of new year goals are good for children?",
    answer:
      "Small, specific and within the child's own control. Good examples are reading for ten minutes a day, finishing homework before play, drinking more water, or learning to tie their shoelaces. Avoid vague goals like 'do better in studies' or outcome goals like 'come first in class', which depend on things a child can't fully control and often end in disappointment.",
  },
  {
    question: "How do I help my child stick to a goal?",
    answer:
      "Keep it small, make it visible, and celebrate effort. Write the goal somewhere your child can see it, track progress with simple ticks or stars, and praise the trying rather than only the result. Expect slip-ups and treat them as normal; what matters is getting back to it, not being perfect.",
  },
  {
    question: "Should young children set new year resolutions?",
    answer:
      "In a light, playful way, yes. For young children, one simple, fun goal is plenty. The point isn't the resolution itself but learning the gentle habit of choosing something to work towards and feeling proud of small progress. Keep it joyful, never a pressure.",
  },
];

export default function Page() {
  return (
    <ArticleLayout slug={post.slug}>
      <JsonLd data={faqSchema(faqs)} />

      <p>
        As one year ends and another begins, there&rsquo;s a natural sense of a fresh start in
        the air. It&rsquo;s a lovely moment to introduce children to a simple, powerful idea:
        that we can choose something to work towards and feel proud as we get there.
      </p>
      <p>
        The trick is to keep it small and kind. Done well, goal-setting builds confidence. Done
        as pressure, it does the opposite. Here&rsquo;s how to get it right.
      </p>

      <h2>Keep goals small and specific</h2>
      <p>
        &ldquo;Do better in studies&rdquo; is too big and too vague to act on. &ldquo;Read for
        ten minutes every evening&rdquo; or &ldquo;pack my own school bag each night&rdquo; is
        something a child can actually picture and do. Small, clear goals give a child regular
        little wins &mdash; and those wins are what keep them going.
      </p>

      <h2>Focus on effort, not outcome</h2>
      <p>
        A goal like &ldquo;come first in class&rdquo; depends on many things outside a
        child&rsquo;s control, and often ends in disappointment even after real effort. Aim
        instead at what they can control: the practising, the reading, the trying. Effort goals
        build habits that last long after any single result.
      </p>

      <h2>Let the goal be theirs</h2>
      <p>
        Sit together and let your child suggest what they&rsquo;d like to work on. You can guide
        gently, but a goal a child chooses is one they&rsquo;ll own. It might be about studies,
        a sport, a kindness habit, or a small responsibility at home &mdash; all of these count.
      </p>
      <blockquote>
        The aim isn&rsquo;t a perfect resolution. It&rsquo;s teaching a child the quiet joy of
        choosing something, working at it, and watching themselves improve.
      </blockquote>

      <h2>Make progress visible</h2>
      <ul>
        <li><strong>Write it down.</strong> Put the goal on a chart or the fridge where your child sees it daily.</li>
        <li><strong>Track it simply.</strong> A tick, a star or a sticker for each day keeps it real and rewarding.</li>
        <li><strong>Celebrate the trying.</strong> Notice the effort out loud, not just the finish line.</li>
        <li><strong>Review gently.</strong> Check in each week &mdash; adjust the goal if it&rsquo;s too easy or too hard.</li>
      </ul>

      <h2>Expect wobbles &mdash; they&rsquo;re normal</h2>
      <p>
        Some days the goal will slip, and that&rsquo;s completely fine. What you&rsquo;re really
        teaching is how to begin again after a missed day without guilt. That resilience matters
        far more than a perfect record, and it&rsquo;s a lesson that serves children for life.
      </p>

      <h2>A fresh start, together</h2>
      <p>
        Goal-setting fits naturally with building steady routines at home &mdash; the same
        spirit as our guide to{" "}
        <Link href="/blog/screen-time-rules-that-actually-work">
          setting rules that actually work
        </Link>
        . And if one goal is about studies, a calm plan like our{" "}
        <Link href="/blog/half-yearly-exam-preparation-plan-for-parents">
          exam preparation plan
        </Link>{" "}
        can help turn it into daily steps.
      </p>
      <p>
        At SREE SREE, we love seeing children grow in confidence as much as in marks. Here&rsquo;s
        to a happy, healthy new year for your family &mdash; and if you&rsquo;d like to talk about
        the year ahead for your child, <Link href="/contact">we&rsquo;re here</Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>What kind of new year goals suit children?</h3>
      <p>
        Small, specific goals within the child&rsquo;s own control &mdash; like reading ten
        minutes a day &mdash; rather than vague or outcome-based ones.
      </p>
      <h3>How do I help my child stick to a goal?</h3>
      <p>
        Keep it small, make the progress visible, and celebrate effort. Treat slip-ups as normal
        and simply begin again.
      </p>
      <h3>Should young children set resolutions?</h3>
      <p>
        Yes, in a light and playful way &mdash; one simple, fun goal is plenty. The habit of
        trying matters more than the resolution itself.
      </p>
    </ArticleLayout>
  );
}
