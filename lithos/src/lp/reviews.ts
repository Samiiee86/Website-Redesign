import type { Review } from "../alternatives/AlternativePage";

/* Every review used on the ad pages, in one place. A page picks its
   own by key (data "reviews.keys"); with none it shows the default seven. */

const IMG = "https://assets.testmuai.com/resources/images";
const CAPTERRA = { icon: `${IMG}/lambdaTestReview/Capterra.svg`, label: "Posted on Capterra" };

export const REVIEWS: Record<string, Review> = {
  "james-davis": {
    name: "James Davis",
    by: "CTO at Roster / Co-Founder",
    quote: "I evaluated a lot of AI automation testing tools earlier this year and ended up going with TestMu AI. We've been using them for a couple months and my QA team loves it. KaneAI is ahead of the competition. We highly recommend.",
    img: `${IMG}/james-davis.png`,
    url: "https://twitter.com/jamesdavis",
    on: "x",
  },
  "michelle-walstra": {
    name: "Michelle Walstra",
    by: "@michellesjames",
    quote: "Within 5 minutes of using @testmuai, I can already tell this product is going to add immense value.",
    img: `${IMG}/michellesjames.png`,
    url: "https://twitter.com/michellesjames",
    on: "x",
  },
  "microsoft-india-and-south-asia": {
    name: "Microsoft India and South Asia",
    by: "@MicrosoftIndia",
    quote: "See how TestMu AI is #Futureready to enable blazing-fast test orchestration seamlessly integrated with organizations' existing CI/CD platforms, using #Microsoft Azure.",
    img: `${IMG}/MicrosoftIndia-tweet-review.png`,
    url: "https://twitter.com/MicrosoftIndia",
    on: "x",
  },
  "stephan-smuts": {
    name: "Stephan Smuts",
    by: "@spsmuts",
    quote: "Anyone who needs to test their code on different platforms try TestMu AI. Great service from this company.",
    img: `${IMG}/spsmuts-tweet-review.png`,
    url: "https://twitter.com/spsmuts",
    on: "x",
  },
  "ben-pritchard": {
    name: "Ben Pritchard",
    by: "@yesiamben",
    quote: "Super top notch customer support from @testmuai- just throwing it out there if you're looking for a decent browser testing platform, they get my full double thumbs up. 👍👍",
    img: `${IMG}/ben.png`,
    url: "https://twitter.com/yesiamben",
    on: "x",
  },
  "matthew-bryson": {
    name: "Matthew Bryson",
    by: "@mbrysonuk",
    quote: "Second day using @testmuai and it's already proven itself a lot faster than Cross Browser Testing and BrowserStack, at half the price!",
    img: `${IMG}/matthew-bryson-review.jpg`,
    url: "https://twitter.com/mbrysonuk/status/1238148964693803009",
    on: "x",
  },
  "hiroyuki-maruno": {
    name: "Hiroyuki Maruno",
    by: "@hirokyMaruno",
    quote: "For cross browser testing, BrowserStack seems to be the default, but it's too heavy, difficult to use, and expensive. So I'm trying out other testing tools. So far, TestMu AI seems to be the best.",
    img: `${IMG}/peroyuki_-review.png`,
    url: "https://twitter.com/peroyuki_/status/1269886996693962752",
    on: "x",
  },
  "eric-g": {
    name: "Eric G",
    by: "Capterra reviewer",
    quote: "Seems like a good alternative to BrowserStack. The inclusion of a free tier is a definite plus. There were a good mix of real devices.",
    img: `${IMG}/lambdaTestReview/capterra-logo-icon-2.png`,
    url: "https://www.capterra.com/p/170732/LambdaTest/reviews/",
    on: CAPTERRA,
  },
  "karine-kirche": {
    name: "Karine Kirche",
    by: "AWS Marketplace",
    quote: "My experiences with BrowserStack and TestMu AI include conducting very important tests on both products. I was really surprised by TestMu AI. It was a very good service and for the price, I think it is a very good solution.",
    img: `${IMG}/youpi78.png`,
    url: "https://aws.amazon.com/marketplace/",
    on: { icon: "/img/integrations/color/aws.svg", label: "Posted on AWS Marketplace" },
  },
  "yash-jain": {
    name: "Yash Jain",
    by: "@jainysh",
    quote: "It's my first time testing a web app for cross-browser compatibility. Last week, it took a week to test on real devices. We started using @testmuai this week, and it took just 10 mins. Pretty cool stuff. The best part? I can connect my local server to the cloud via tunnel, on the go.",
    img: `${IMG}/yash-jain.png`,
    url: "https://twitter.com/jainysh",
    on: "x",
  },
  "ibrahim-tanyalcin": {
    name: "Ibrahim Tanyalcin",
    by: "@ibrhmTanyalcin",
    quote: "One of the hardest and most annoying stuff that gets me each time is flushing the cache on iOS, people, @testmuai has done a great job of integrating developer console on all iPhone models.",
    img: `${IMG}/Ibrahim.png`,
    url: "https://twitter.com/ibrhmTanyalcin",
    on: "x",
  },
};

const DEFAULT = ["james-davis", "michelle-walstra", "microsoft-india-and-south-asia", "stephan-smuts", "ben-pritchard", "matthew-bryson", "hiroyuki-maruno"];

export function pickReviews(keys?: string[]): Review[] {
  return (keys && keys.length ? keys : DEFAULT).map((k) => REVIEWS[k]).filter(Boolean);
}
