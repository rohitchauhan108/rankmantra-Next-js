import SocialPortfolio from "@/components/our-work/SocialPortfolio";

export const metadata = {
  title: "Social Media Marketing Portfolio | Rankmantra",
  description: "Content samples, reels, content strategy, ad campaigns and client reviews from Rankmantra's social media marketing work on Instagram, Facebook and LinkedIn.",
  alternates: { canonical: "https://rankmantra.com/our-work/social-media-marketing/" },
  openGraph: { title: "Social Media Marketing Portfolio | Rankmantra", description: "Content samples, reels, content strategy, ad campaigns and client reviews from Rankmantra's social media marketing work on Instagram, Facebook and LinkedIn.", url: "https://rankmantra.com/our-work/social-media-marketing/", images: ["/our-work/social/post-1.jpg"] },
};

export default function Page() {
  return <SocialPortfolio />;
}
