import advice from "@/assets/advice.webp";
import ggsipu from "@/assets/ggsipu.webp";

// Blocks: { type: "p" | "h2" | "quote" | "strong", text }
export const posts = [
  {
    slug: "one-piece-of-advice",
    title: "What is the one piece of advice you would give to anyone?",
    category: "Positive Advice to Everyone",
    date: "2019-10-10",
    readTime: "1 minute read",
    excerpt: "Always keep calm and focus on your own.",
    image: advice,
    body: [
      { type: "p", text: "My one piece of advice to anyone is:" },
      { type: "quote", text: "Always keep calm and focus on your own." },
      {
        type: "p",
        text: "There are many circumstance come in our life and some of them were affect very badly to us but doesn’t matter what the hell were happening ignore all of them and always focus on your own. Don’t listen other advice always if there were not good but some of the advice were good so sometimes apply them also but don’t make other to control your life. Make your own control in your life. Don’t let other to handle your things which were happen in your life try to fixed it by your self. Some circumstance were faced while doing these all things. They were:",
      },
      { type: "h2", text: "Friends circle" },
      {
        type: "quote",
        text: "When ever we start thinking on our own then our friends feel jealous. I don’t mean to say that our friends were bad and don’t listen to them but it is the fact that our friends feel little bit jealous when we start thinking on your own. They feel that we became selfish person but they don’t want to understand that we are doing good.",
      },
      {
        type: "p",
        text: "I don’t mean to say that don’t listen to your friends. I want to tell that listen there good thought and advice and ignore the bad one.",
      },
      {
        type: "p",
        text: "Hope it is understandable to all of them and it is good advice form my side so try to apply in your life.",
      },
      { type: "strong", text: "Always Be happy and Do Good To All." },
      { type: "p", text: "Good luck!" },
    ],
  },
  {
    slug: "what-is-ggsipu",
    title: "What is GGSIPU?",
    category: "About University",
    date: "2019-10-10",
    readTime: "1 minute read",
    excerpt: "So, how's the condition now?",
    image: ggsipu,
    // The article itself lives on Quora.
    externalUrl: "https://www.quora.com/What-is-GGS-IPU/answer/Suraj-Shah-199",
  },
];

export const localPosts = posts.filter((post) => !post.externalUrl);

export const formatDate = (iso) =>
  new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));
