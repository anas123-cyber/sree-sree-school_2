import Link from "next/link";
import ArticleLayout from "@/components/ArticleLayout";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { getPost } from "@/lib/posts";

const post = getPost("teaching-children-the-joy-of-giving-this-festive-season")!;

export const metadata = pageMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${post.slug}`,
  image: post.image,
  article: true,
  keywords: [
    "teaching children to give",
    "raising generous kind children",
    "festive season values for kids",
    "kindness activities for children",
    "school with values Eluru",
  ],
});

const faqs = [
  {
    question: "How do I teach my child to be generous without forcing it?",
    answer:
      "Model it yourself, keep it small, and let them choose. Children copy what they see, so let them watch you give and help. Start with little acts they can manage, like sharing a snack or donating one toy they pick themselves. When giving is their own choice rather than an order, the kindness becomes real and lasts.",
  },
  {
    question: "What are simple ways children can give during the festive season?",
    answer:
      "Sorting and donating old clothes or toys in good condition, making a card for a grandparent or a helper, sharing sweets with neighbours, helping a younger sibling, or spending a little time with an elderly relative. Giving time and kindness counts just as much as giving things.",
  },
  {
    question: "Why is teaching giving important for children?",
    answer:
      "Children who learn to give grow more empathetic, grateful and content. Generosity builds a sense of connection to others and balances the natural focus on receiving that the festive season encourages. It is one of the quiet foundations of a kind, well-adjusted adult.",
  },
];

export default function Page() {
  return (
    <ArticleLayout slug={post.slug}>
      <JsonLd data={faqSchema(faqs)} />

      <p>
        December is a season of celebration &mdash; lights, sweets, new clothes and, for most
        children, the happy question of what they might receive. It&rsquo;s also the perfect
        time to teach a lesson that lasts far longer than any gift: that giving feels even
        better than getting.
      </p>
      <p>
        You don&rsquo;t need grand gestures or money to teach it. A few small, genuine moments
        do more than any lecture.
      </p>

      <h2>Children learn giving by watching you</h2>
      <p>
        Long before they listen to what we say, children copy what we do. When they see you
        help a neighbour, share with a relative, or thank the people who help your family, they
        absorb that this is simply how good people behave. Your everyday kindness is the first
        and best lesson.
      </p>

      <h2>Let them choose what to give</h2>
      <p>
        Generosity that is forced isn&rsquo;t generosity. Instead of telling your child which
        toy to give away, invite them to sort through their things and choose one or two in good
        condition for a child who has less. The choice is what makes it theirs &mdash; and what
        makes it stick.
      </p>

      <h2>Giving isn&rsquo;t only about things</h2>
      <ul>
        <li><strong>Time.</strong> A few minutes spent with an elderly grandparent is a real gift.</li>
        <li><strong>Words.</strong> A handmade card or a thank-you note means a great deal to the person who receives it.</li>
        <li><strong>Help.</strong> Setting the table, helping a younger sibling, or carrying something for an elder all count.</li>
        <li><strong>Kindness to helpers.</strong> A warm word and a sweet for the people who help your home teaches respect that no textbook can.</li>
      </ul>
      <blockquote>
        The child who learns to give grows up richer in the things that money can&rsquo;t buy
        &mdash; empathy, gratitude and contentment.
      </blockquote>

      <h2>Talk about how it feels</h2>
      <p>
        After your child gives something or helps someone, ask them gently how it felt. Naming
        that warm feeling helps them connect the act with the joy, so they look for it again.
        Over time, giving stops being a chore and becomes something they genuinely enjoy.
      </p>

      <h2>A season to grow kind hearts</h2>
      <p>
        The festive weeks give families a natural, happy setting to practise kindness together.
        It fits beautifully with the everyday work of{" "}
        <Link href="/blog/raising-honest-kind-children">raising honest, kind children</Link>{" "}
        &mdash; something we care about deeply at SREE SREE, where values sit at the heart of
        everything we teach.
      </p>
      <p>
        If you&rsquo;d like to know more about how we weave character and kindness into school
        life, <Link href="/contact">we&rsquo;d love to tell you</Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>How do I teach giving without forcing it?</h3>
      <p>
        Model it, keep it small, and let your child choose what to give. Kindness that is their
        own choice becomes real and lasting.
      </p>
      <h3>What can children give during the festive season?</h3>
      <p>
        Old toys or clothes they choose, a handmade card, time with an elder, help at home, or
        kindness to the people who help your family.
      </p>
      <h3>Why does teaching giving matter?</h3>
      <p>
        Children who learn to give grow more empathetic, grateful and content &mdash; it is a
        quiet foundation of a kind adult.
      </p>
    </ArticleLayout>
  );
}
