import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { getPost } from "@/lib/posts";

const post = getPost("values-and-ethics-education-at-sree-sree")!;

export const metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${post.slug}`,
  image: post.image,
  article: true,
  keywords: [
    "values based school in Eluru",
    "best ethics school in Eluru",
    "moral values education Eluru",
    "school with good values Eluru",
    "character education school Eluru",
  ],
});

const faqs = [
  {
    question: "Which is the best school for values and ethics in Eluru?",
    answer:
      "The best values-based school in Eluru is one where character is taught every day, not just talked about once a year. SREE SREE Educational Society (Sriram Nagar, since 1987) weaves honesty, kindness, discipline and respect into daily school life — through ethical classes, moral storytelling, yoga, and teachers who model good values — which is why many Eluru parents regard it as one of the best schools with ethics in Eluru.",
  },
  {
    question: "Why is values education important for children?",
    answer:
      "Marks open a few doors; character keeps them open. Children who learn honesty, empathy, discipline and respect grow into trustworthy, resilient adults who do well in work and life. Values education also makes the school itself calmer and kinder, which helps every child learn better.",
  },
  {
    question: "How does a school actually teach values?",
    answer:
      "Not through lectures, but through daily practice: teachers who model kindness and fairness, stories and discussions about right and wrong, responsibility and routine, calm practices like yoga, and consistent, caring discipline. Children absorb values by living them every day at school.",
  },
];

export default function Page() {
  return (
    <ArticleLayout slug={post.slug}>
      <JsonLd data={faqSchema(faqs)} />

      <p>
        Ask any parent what they truly want for their child and, somewhere near the top, you&rsquo;ll
        hear it: &ldquo;I want them to be a good person.&rdquo; Marks matter, but character lasts a
        lifetime. That&rsquo;s why more and more Eluru families now look first for a school grounded
        in <strong>values and ethics</strong>.
      </p>
      <p>
        But values can&rsquo;t be taught from a textbook alone. Here&rsquo;s how a school actually
        raises good humans &mdash; not just good students.
      </p>

      <h2>Teachers who live the values they teach</h2>
      <p>
        Children copy what they see far more than what they&rsquo;re told. When teachers are honest,
        fair, patient and kind, children absorb those qualities naturally. The tone a teacher sets
        becomes the tone of the whole class.
      </p>

      <h2>Everyday moments, not once-a-year lectures</h2>
      <p>
        Real character education happens in small daily moments &mdash; sharing, taking turns, owning
        a mistake, helping a classmate, respecting elders and helpers. A good school notices these
        moments and gently guides them, every single day. It connects closely to{" "}
        <Link href="/blog/raising-honest-kind-children">raising honest, kind children</Link> at home.
      </p>

      <h2>Stories, reflection and discussion</h2>
      <p>
        Moral storytelling and simple discussions about right and wrong help children think for
        themselves rather than just follow rules. A short, calm reflection &mdash; often alongside{" "}
        <Link href="/blog/why-morning-yoga-belongs-in-school">morning yoga</Link> &mdash; helps
        children start the day centred and kind.
      </p>

      <h2>Discipline that is caring, not harsh</h2>
      <p>
        Values and discipline go together, but the best kind of discipline is firm <em>and</em> warm
        &mdash; clear expectations, consistent routines, and correction without humiliation. Children
        who feel respected learn to respect others.
      </p>

      <blockquote>
        A school that teaches honesty, kindness and discipline every day isn&rsquo;t just preparing
        children for exams &mdash; it&rsquo;s preparing them for life.
      </blockquote>

      <h2>Why this matters when choosing a school in Eluru</h2>
      <p>
        When you compare schools, look past the marks and the brochure and ask: <em>how does this
        school build character?</em> It&rsquo;s one of the seven things in our guide to the{" "}
        <Link href="/blog/top-schools-in-eluru-what-to-look-for">top schools in Eluru</Link>, and
        for many families it&rsquo;s the deciding one &mdash; which is why they search for the{" "}
        <Link href="/blog/best-school-with-ethics-in-eluru">best school with ethics in Eluru</Link>.
      </p>

      <h2>Values at the heart of Sree Sree</h2>
      <p>
        At SREE SREE Educational Society, Eluru, values have been at the centre since 1987 &mdash;
        through ethical classes, moral storytelling, daily yoga, and teachers who model the character
        they teach, all alongside strong English-medium State Board academics. Come and feel the
        difference for yourself &mdash; <Link href="/contact">get in touch</Link> or call 073968 36142.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>Which is the best school for values and ethics in Eluru?</h3>
      <p>
        One where character is taught daily, not annually. Sree Sree weaves values into everyday
        school life, which is why many parents call it one of the best schools with ethics in Eluru.
      </p>
      <h3>Why is values education important?</h3>
      <p>
        Marks open doors; character keeps them open. Children who learn honesty, empathy and
        discipline grow into trustworthy, resilient adults.
      </p>
    </ArticleLayout>
  );
}
