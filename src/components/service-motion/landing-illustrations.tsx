import servicesPitchSvg from "@/assets/marketing-motion/services-pitch.svg?raw";
import faqCommentsSvg from "@/assets/marketing-motion/faq-comments.svg?raw";
import { InlineSvg } from "@/components/site/InlineSvg";
import { IllustrationMotion } from "./illustrations";

export function LandingPitchArt({ stillImage }: { stillImage?: string }) {
  return (
    <IllustrationMotion className="sb-services-illustration">
      <InlineSvg svg={servicesPitchSvg} prefix="mkp" className="animated-illustration" />
      {stillImage && <img className="still-illustration" src={stillImage} alt="" loading="lazy" />}
    </IllustrationMotion>
  );
}

export function LandingCommentsArt({ stillImage }: { stillImage?: string }) {
  return (
    <IllustrationMotion className="sb-faqs-comments-img">
      <InlineSvg svg={faqCommentsSvg} prefix="mkc" className="animated-illustration" />
      {stillImage && <img className="still-illustration" src={stillImage} alt="" loading="lazy" />}
    </IllustrationMotion>
  );
}
