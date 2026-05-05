export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  content: string;
}

export const site = {
  name: "Wellness with Bhumi",
  tagline: "Calm your body, center your mind, and enjoy your day.",
  description:
    "Private yoga coaching, meditation guidance, and wellness support for beginners and regular practitioners.",
  heroImage: "/images/hero.svg",
  aboutImage: "/images/about.svg",
  blogImage: "/images/blog.svg",
};

export const contact = {
  name: "Bhumika Tiwari",
  phone: "(+1) 555-123-4567",
  email: "hello@wellnesswithbhumi.com",
  instagram: "@wellness.bhumi",
  instagramUrl: "https://www.instagram.com/wellness.bhumi?igsh=MTh5cWo1eWtybHI5Ng==",
};

export const features = [
  {
    title: "Flexible yoga sessions",
    description:
      "Gentle flows, strength-building sequences, and relaxation practices tailored to your needs.",
  },
  {
    title: "Guided meditation",
    description:
      "Simple breathing techniques and guided sessions to reduce stress and improve focus.",
  },
  {
    title: "Well-being support",
    description:
      "Easy lifestyle ideas for better sleep, posture, and everyday balance.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "mindful-mornings",
    title: "Mindful mornings for better days",
    excerpt:
      "Start your day with gentle breath work and movement that sets a calm, positive tone.",
    date: "May 4, 2026",
    readTime: "4 min read",
    image: "/images/blog.svg",
    content:
      "Begin each morning with a few minutes of deep breathing. Your breath can help you settle into the day before the noise begins.\n\nA short yoga sequence made of easy standing, kneeling, and seated poses wakes the body with kindness. Focus on opening your chest and shoulders.\n\nFinish your morning routine with a small gratitude practice. Writing down one clear intention can shift the whole day into a calmer rhythm.",
  },
  {
    slug: "breath-and-balance",
    title: "Breath and balance: simple practices",
    excerpt:
      "Learn how breath awareness and gentle balance work can increase energy and reduce tension.",
    date: "May 2, 2026",
    readTime: "3 min read",
    image: "/images/blog.svg",
    content:
      "A calm breath helps you stay present in each pose. Try alternating long inhales and slow exhales while standing tall.\n\nBalance work does not need to be difficult. Begin with a stable, grounded stance and move slowly, inviting attention to one point.\n\nSmall daily moments of balance and breath support better posture and a peaceful mindset over time.",
  },
  {
    slug: "evening-unwind",
    title: "Evening unwind: relax with yoga",
    excerpt:
      "A gentle evening routine to release tightness, soothe the mind, and prepare for rest.",
    date: "April 28, 2026",
    readTime: "4 min read",
    image: "/images/blog.svg",
    content:
      "Slow, mindful stretches in the evening help ease the body after a busy day. Focus on the hips, neck, and shoulders.\n\nPractice a simple lying pose with support under the knees, letting the spine soften and the breath deepen.\n\nFinish with a few minutes of seated meditation or quiet reflection to signal rest and recovery.",
  },
];
