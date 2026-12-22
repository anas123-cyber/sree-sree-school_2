import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { getPost } from "@/lib/posts";

const post = getPost("school-with-robotics-yoga-and-values-in-eluru")!;

export const metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${post.slug}`,
  image: post.image,
  article: true,
  keywords: [
    "school with robotics in Eluru",
    "school with yoga in Eluru",
    "coding classes school Eluru",
    "best school in Eluru",
    "holistic school Eluru",
  ],
});

const faqs = [
  {
    question: "Which school in Eluru offers robotics, yoga and values together?",
    answer:
      "SREE SREE Educational Society in Sriram Nagar, Eluru combines future-ready skills (robotics, AI and coding), daily yoga and pranayama, and a strong focus on values — alongside its English-medium State Board academics for Classes I to X. This blend of future skills, inner calm and character is what makes it stand out among schools in Eluru.",
  },
  {
    question: "Why should a school teach robotics and coding to young children?",
    answer:
      "Robotics and coding teach children to think logically, solve problems step by step, and stay curious — skills that matter in almost every future career. Introduced in a fun, hands-on way, they build confidence and creativity, not pressure. It is one of the clearest ways a school prepares children for the world they will grow up in.",
  },
  {
    question: "Does yoga really help school children?",
    answer:
      "Yes. Daily yoga and pranayama help children focus better, stay calmer, manage stress and build healthy bodies. A calm, centred child learns more easily and behaves better — which is why many good schools now begin the day with yoga.",
  },
];

export default function Page() {
  return (
    <ArticleLayout slug={post.slug}>
      <JsonLd data={faqSchema(faqs)} />

      <p>
        The best schools don&rsquo;t just prepare children for exams &mdash; they prepare them for
        life. And life needs three things that don&rsquo;t always come together: the <strong>skills</strong>{" "}
        of the future, the <strong>calm</strong> to use them well, and the <strong>character</strong>{" "}
        to use them rightly.
      </p>
      <p>
        In Eluru, a school that balances robotics, yoga and values gives children a genuine head
        start. Here&rsquo;s why each one matters.
      </p>

      <h2>Robotics, AI &amp; coding &mdash; the skills of the future</h2>
      <p>
        Tomorrow&rsquo;s world will be built on technology, and children who meet it early meet it
        without fear. Through block and Python coding, robotics kits and simple AI projects, children
        learn to think logically, break big problems into small steps, and create &mdash; not just
        consume. Our post on{" "}
        <Link href="/blog/robotics-and-ai-for-school-children">robotics and AI for school children</Link>{" "}
        explains how this works at a young age.
      </p>

      <h2>Yoga &amp; pranayama &mdash; the calm to learn</h2>
      <p>
        All the skills in the world mean little if a child can&rsquo;t sit, focus and stay calm. Daily
        yoga and pranayama steady the mind, improve concentration, and help children manage stress and
        emotions. A centred child simply learns better &mdash; more in our article on{" "}
        <Link href="/blog/why-morning-yoga-belongs-in-school">why morning yoga belongs in school</Link>.
      </p>

      <h2>Values &amp; character &mdash; the compass</h2>
      <p>
        Skills point to <em>what</em> a child can do; values decide <em>how</em> they use it. Honesty,
        kindness, discipline and respect turn a clever child into a trustworthy adult. This is the heart
        of a good school &mdash; see{" "}
        <Link href="/blog/values-and-ethics-education-at-sree-sree">
          how values and ethics are taught every day
        </Link>{" "}
        and why families seek the{" "}
        <Link href="/blog/best-school-with-ethics-in-eluru">best school with ethics in Eluru</Link>.
      </p>

      <blockquote>
        Future skills without calm become stressful. Skills without values become risky. A school that
        teaches all three &mdash; robotics, yoga and values &mdash; raises capable, calm, good humans.
      </blockquote>

      <h2>Three strengths, one school</h2>
      <p>
        At SREE SREE Educational Society, Sriram Nagar, Eluru, children get all three alongside strong
        English-medium State Board academics (Classes I to X): hands-on robotics and computer labs,
        daily yoga and pranayama, and values woven through every day &mdash; a tradition since 1987.
        Come and see it in action: <Link href="/contact">visit us</Link> or call 073968 36142.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>Which school in Eluru offers robotics, yoga and values together?</h3>
      <p>
        Sree Sree Educational Society, Sriram Nagar &mdash; combining robotics/AI, daily yoga, and a
        strong values focus with English-medium State Board academics for Classes I–X.
      </p>
      <h3>Why teach robotics and coding to young children?</h3>
      <p>
        It builds logical thinking, problem-solving and curiosity in a fun, hands-on way &mdash;
        skills that help in almost every future path.
      </p>
    </ArticleLayout>
  );
}
