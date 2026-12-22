import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { getPost } from "@/lib/posts";

const post = getPost("schools-in-sriram-nagar-eluru")!;

export const metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${post.slug}`,
  image: post.image,
  article: true,
  keywords: [
    "schools in Sriram Nagar Eluru",
    "school near Sriram Nagar Eluru",
    "schools near me Eluru",
    "best school in Eluru",
    "primary school Sriram Nagar",
  ],
});

const faqs = [
  {
    question: "Which schools are in Sriram Nagar, Eluru?",
    answer:
      "Sriram Nagar in Eluru is home to SREE SREE Educational Society, an English-medium State Board school (Classes I to X) established in 1987, located on Sriram Nagar 10th Road. Families in and around Sriram Nagar, Sanivarapupeta and Xaviernagar choose it for its nearness, caring teachers, science and robotics, yoga and strong values.",
  },
  {
    question: "Is it better to choose a school close to home?",
    answer:
      "For most children, yes. A nearby school means shorter travel, less tiredness, easier pick-up and drop, quicker help in an emergency, and more time for rest, play and study. As long as the nearby school is a good one, proximity is a real advantage for the whole family.",
  },
  {
    question: "How do I pick the right school near Sriram Nagar?",
    answer:
      "Shortlist the schools close to you, then visit each and check the teaching quality, safety, activities, values and fees. Choose the one that balances a short commute with genuine quality, rather than a far-away school that simply has a bigger name.",
  },
];

export default function Page() {
  return (
    <ArticleLayout slug={post.slug}>
      <JsonLd data={faqSchema(faqs)} />

      <p>
        If you live in or around Sriram Nagar, Eluru, one of the kindest things you can do for your
        child is choose a good school close to home. A shorter journey means a calmer, better-rested
        child &mdash; and an easier daily routine for the whole family.
      </p>
      <p>
        Here&rsquo;s a quick, practical guide for parents in this area.
      </p>

      <h2>Why a nearby school helps your child</h2>
      <ul>
        <li><strong>Less travel, less tiredness.</strong> Long commutes drain young children before the school day even begins.</li>
        <li><strong>More time for what matters.</strong> Rest, play, reading and family time &mdash; all easier when school is close.</li>
        <li><strong>Peace of mind.</strong> If your child is unwell or needs you, a nearby school means you can reach them quickly.</li>
        <li><strong>Easier involvement.</strong> You can attend meetings and events without a long trip.</li>
      </ul>

      <h2>Don&rsquo;t trade quality for distance &mdash; you may not have to</h2>
      <p>
        Nearness only helps if the nearby school is genuinely good. The good news for Sriram Nagar
        families is that you don&rsquo;t have to choose between the two. Use the same checklist you
        would for any school &mdash; our guide to{" "}
        <Link href="/blog/top-schools-in-eluru-what-to-look-for">
          what to look for in the top schools in Eluru
        </Link>{" "}
        walks you through it.
      </p>

      <h2>What families in this area value</h2>
      <p>
        Parents around Sriram Nagar, Sanivarapupeta and Xaviernagar tend to want the same things: a
        safe campus, caring teachers, strong English-medium State Board academics, activities like{" "}
        <Link href="/blog/robotics-and-ai-for-school-children">robotics</Link> and{" "}
        <Link href="/blog/why-morning-yoga-belongs-in-school">yoga</Link>, affordable fees, and a
        clear focus on being the{" "}
        <Link href="/blog/best-school-with-ethics-in-eluru">best school with ethics in Eluru</Link>.
      </p>

      <blockquote>
        The best school for your child is often closer than you think &mdash; a good school near home
        gives your child more rest, more routine, and more of you.
      </blockquote>

      <h2>Sree Sree &mdash; right here in Sriram Nagar</h2>
      <p>
        SREE SREE Educational Society is located on Sriram Nagar 10th Road, Eluru, and has served
        local families since 1987. English-medium State Board education for Classes I to X, caring
        teachers, science and robotics, daily yoga, and strong values &mdash; all close to home.{" "}
        <Link href="/contact">Drop by for a visit</Link> or call 073968 36142.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>Which schools are in Sriram Nagar, Eluru?</h3>
      <p>
        Sree Sree Educational Society, on Sriram Nagar 10th Road &mdash; an English-medium State
        Board school (Classes I–X) established in 1987, popular with local families.
      </p>
      <h3>Is it better to choose a school close to home?</h3>
      <p>
        For most children, yes &mdash; less travel, more rest and routine, and quicker help if
        needed, as long as the nearby school is a good one.
      </p>
    </ArticleLayout>
  );
}
