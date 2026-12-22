import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { getPost } from "@/lib/posts";

const post = getPost("best-english-medium-school-in-eluru")!;

export const metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${post.slug}`,
  image: post.image,
  article: true,
  keywords: [
    "best English medium school in Eluru",
    "English medium school Eluru",
    "English medium primary school Eluru",
    "convent school in Eluru",
    "best school in Eluru",
  ],
});

const faqs = [
  {
    question: "Which is the best English-medium school in Eluru?",
    answer:
      "A good English-medium school in Eluru teaches strong English alongside the mother tongue, builds speaking confidence, and doesn't sacrifice understanding for accent. SREE SREE Educational Society (Sriram Nagar, since 1987) offers English-medium Andhra Pradesh State Board education for Classes I to X, with Telugu and Hindi taught as subjects, so children become confident in English without losing their roots.",
  },
  {
    question: "Is English medium better than Telugu medium?",
    answer:
      "Neither is simply better; it depends on the child. English medium opens more higher-study and career doors, but a strong mother tongue gives deeper understanding in the early years. The best schools build both. Read our comparison of English medium vs Telugu medium for a fuller picture.",
  },
  {
    question: "At what age should a child start English-medium school?",
    answer:
      "Children can begin English-medium schooling from the earliest classes, as long as the school introduces English gently and keeps the mother tongue alive too. What matters most is that the child understands, speaks and enjoys learning, rather than just memorising English words.",
  },
];

export default function Page() {
  return (
    <ArticleLayout slug={post.slug}>
      <JsonLd data={faqSchema(faqs)} />

      <p>
        In Eluru, &ldquo;English medium&rdquo; is near the top of almost every parent&rsquo;s wish
        list &mdash; and for good reason. Strong English opens doors to higher studies and careers.
        But here&rsquo;s the catch: not every English-medium school is a genuinely <em>good</em> one.
      </p>
      <p>
        So how do you find the best English-medium school in Eluru? Look beyond the label and check
        these things.
      </p>

      <h2>English that builds confidence, not fear</h2>
      <p>
        A good English-medium school gets children <em>speaking</em> &mdash; answering in class,
        reading aloud, telling stories &mdash; not just filling worksheets. Confidence in English
        comes from daily use in a warm, encouraging classroom. If your child is on the quieter side,
        our post on{" "}
        <Link href="/blog/helping-shy-children-speak-with-confidence">
          helping a shy child speak up
        </Link>{" "}
        pairs well with this.
      </p>

      <h2>It should not kill understanding</h2>
      <p>
        The biggest mistake a weak English-medium school makes is teaching children to recite words
        they don&rsquo;t understand. The best schools let teachers explain a tricky idea in Telugu
        when needed, so the <em>concept</em> lands first and the English follows. That balance is the
        whole point &mdash; see our take on{" "}
        <Link href="/blog/english-medium-vs-telugu-medium-school">
          English medium vs Telugu medium
        </Link>.
      </p>

      <h2>Mother tongue still matters</h2>
      <p>
        A child who loses Telugu to gain English has made a poor trade. Good schools teach Telugu
        (and Hindi) as real subjects alongside English, so children grow up strong in all three.
        Our article on{" "}
        <Link href="/blog/why-telugu-matters-in-an-english-medium-world">
          why Telugu still matters
        </Link>{" "}
        explains why this balance is worth protecting.
      </p>

      <h2>Strong foundations and good teachers</h2>
      <p>
        English medium or not, the fundamentals decide everything: caring, experienced teachers,
        sound reading and writing habits, and a school that builds{" "}
        <Link href="/blog/building-a-reading-habit-in-children">a love of reading</Link>. Those are
        what turn an &ldquo;English-medium school&rdquo; into a genuinely good one.
      </p>

      <blockquote>
        The best English-medium school isn&rsquo;t the one with the fanciest brochure &mdash;
        it&rsquo;s the one where children truly understand, speak with confidence, and keep their
        mother tongue too.
      </blockquote>

      <h2>Sree Sree: English medium, done right</h2>
      <p>
        SREE SREE Educational Society in Sriram Nagar, Eluru has offered English-medium State Board
        education since 1987, with Telugu and Hindi as subjects, experienced teachers, and a focus on
        real understanding and values. Come see a class in action &mdash;{" "}
        <Link href="/contact">get in touch</Link> or call 073968 36142.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>Which is the best English-medium school in Eluru?</h3>
      <p>
        One that builds speaking confidence and real understanding while keeping the mother tongue.
        Sree Sree offers English-medium State Board education for Classes I–X on exactly this balance.
      </p>
      <h3>Is English medium better than Telugu medium?</h3>
      <p>
        It depends on the child; the best schools build both. English opens more doors, but a strong
        mother tongue deepens early understanding.
      </p>
    </ArticleLayout>
  );
}
