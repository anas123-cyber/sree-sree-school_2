import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { getPost } from "@/lib/posts";

const post = getPost("winter-health-tips-for-school-children")!;

export const metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${post.slug}`,
  image: post.image,
  article: true,
  keywords: [
    "winter health tips for children",
    "how to prevent cold and cough in kids",
    "healthy winter routine school children",
    "winter care for students Andhra Pradesh",
    "school in Eluru",
  ],
});

const faqs = [
  {
    question: "How can I stop my child catching a cold every winter?",
    answer:
      "You cannot stop every cold, but you can lower how often they happen. Teach regular hand-washing, especially before eating, keep your child warmly but not heavily dressed, make sure they sleep well, and serve warm, home-cooked food with plenty of fruit and vegetables. A rested, well-fed child fights off infections far better than a tired, skipping-breakfast one.",
  },
  {
    question: "Should children still do outdoor play and yoga in winter?",
    answer:
      "Yes. Outdoor play and morning movement keep children fit, improve mood and actually support immunity. Just dress them for the cooler air and let them warm up before vigorous activity. At school, gentle morning yoga is an ideal way to start a winter day.",
  },
  {
    question: "What is a good winter breakfast for a school child?",
    answer:
      "Something warm and filling eaten before leaving home — idli, upma, dalia, pongal, or a hot roti with dal. Add a fruit or a glass of milk. A warm breakfast steadies energy through the cooler morning hours and stops the mid-morning slump that a skipped meal causes.",
  },
];

export default function Page() {
  return (
    <ArticleLayout slug={post.slug}>
      <JsonLd data={faqSchema(faqs)} />

      <p>
        The mornings in Eluru have turned cooler, and with them come the familiar winter
        visitors &mdash; the runny nose, the dry cough, the child who just wants to stay under
        the blanket five minutes longer. A little seasonal care goes a long way, and none of
        it is complicated.
      </p>
      <p>
        Here is a simple, practical checklist to keep your child warm, well and present at
        school through the winter term.
      </p>

      <h2>Dress for the morning, pack for the afternoon</h2>
      <p>
        Winter days here are cold at dawn and warm by noon. Send your child in a light sweater
        or jacket they can remove easily, rather than one thick layer they will sweat in by
        the second period. A child who is damp with sweat and then sits in a breeze catches a
        chill faster than one who was simply a little cool.
      </p>

      <h2>Warm food beats cold shortcuts</h2>
      <p>
        Never let a child leave for school on an empty stomach in winter. A warm breakfast
        &mdash; idli, upma, dalia or a hot roti &mdash; steadies their energy through the
        cooler hours. Keep the lunchbox warm and simple, and add a seasonal fruit. Our guide
        to{" "}
        <Link href="/blog/healthy-school-lunchbox-ideas-andhra">
          healthy lunchbox ideas
        </Link>{" "}
        works just as well in the cold months.
      </p>

      <h2>Hands, hands, hands</h2>
      <p>
        Most winter coughs and colds spread through hands, not air. The single most useful
        habit you can build is hand-washing &mdash; before eating, after play, after a sneeze.
        Tuck a small handkerchief or tissue into your child&rsquo;s bag and teach them to cover
        a cough with their elbow, not their palm.
      </p>

      <h2>Sleep is winter medicine</h2>
      <p>
        The body repairs and defends itself during sleep, and children need plenty of it to
        stay ahead of seasonal bugs. Cold evenings are actually perfect for an earlier, cosier
        bedtime. If bedtime has slipped, our post on{" "}
        <Link href="/blog/why-sleep-matters-more-than-extra-study-hours">
          why sleep matters more than extra study hours
        </Link>{" "}
        has a simple routine to reset it.
      </p>

      <h2>Keep them moving</h2>
      <ul>
        <li><strong>Don&rsquo;t cancel play.</strong> Fresh air and movement support immunity and mood &mdash; just warm up first.</li>
        <li><strong>Morning stretches help.</strong> A few minutes of{" "}
          <Link href="/blog/why-morning-yoga-belongs-in-school">morning yoga</Link>{" "}
          wakes the body gently on a cold day.</li>
        <li><strong>Hydration still counts.</strong> Children drink less when it&rsquo;s cold; remind them, and warm water is fine.</li>
      </ul>
      <blockquote>
        A warm breakfast, a good night&rsquo;s sleep and clean hands prevent more sick days
        than any tonic on the shelf.
      </blockquote>

      <h2>When to keep them home</h2>
      <p>
        A mild cold is no reason to miss school, but a fever, a heavy cough or a child who is
        clearly unwell should rest at home &mdash; both to recover and to avoid passing it
        around the class. Send a quick note to the class teacher so work can be caught up
        gently.
      </p>
      <p>
        If you&rsquo;d like to know how we support children&rsquo;s health and daily routine
        on campus, <Link href="/contact">get in touch</Link> &mdash; we&rsquo;re always happy
        to talk.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>How can I stop my child catching a cold every winter?</h3>
      <p>
        You can&rsquo;t stop every cold, but regular hand-washing, warm dressing, good sleep
        and warm home food make them far less frequent.
      </p>
      <h3>Should children still play outdoors in winter?</h3>
      <p>
        Yes &mdash; outdoor play and gentle morning movement support fitness, mood and
        immunity. Just dress for the cooler air and warm up first.
      </p>
      <h3>What is a good winter breakfast?</h3>
      <p>
        Something warm and filling before leaving home &mdash; idli, upma, dalia or pongal
        &mdash; with a fruit or milk, so energy stays steady through the morning.
      </p>
    </ArticleLayout>
  );
}
