import { FaLinkedin } from "react-icons/fa";
import {
  SocialMenu,
  FooterContainer,
} from "./Footer.styles";


interface FooterArgs {
  tagline: string;
  contact: string;
}

export default function Footer(args: FooterArgs) {
  const currentYear = new Date().getFullYear();

  return (
    <FooterContainer role="contentinfo">
      <p>{args.tagline.replace("{year}", String(currentYear))}</p>
      <SocialMenu>
        <a
          href="https://linkedin.com/in/rodrigobruner"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin size={25} style={{ marginRight: "4px" }} />
          {args.contact}
        </a>
      </SocialMenu>
    </FooterContainer>
  );
}