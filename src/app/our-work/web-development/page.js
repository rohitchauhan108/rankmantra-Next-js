import WebDevPortfolio from "@/components/our-work/WebDevPortfolio";

export const metadata = {
  title: "Website Development Portfolio | Rankmantra",
  description: "Modern, responsive websites we've built for BakeMasters, Khushi Chauhan Designer Studio, Smt. Manjira Devi University and Qcent Hotels, plus our development process.",
  alternates: { canonical: "https://rankmantra.com/our-work/web-development/" },
  openGraph: { title: "Website Development Portfolio | Rankmantra", description: "Modern, responsive websites we've built for BakeMasters, Khushi Chauhan Designer Studio, Smt. Manjira Devi University and Qcent Hotels, plus our development process.", url: "https://rankmantra.com/our-work/web-development/", images: ["/our-work/web/bakemasters-1.jpg"] },
};

export default function Page() {
  return <WebDevPortfolio />;
}
