import { Facebook, Linkedin, Slack } from "lucide-react";

export type ShareConfig = {
  url: string;
  title?: string;
  text?: string;
};

export type SocialProvider = "Linkedin" | "Facebook" | "Slack" | "clipboard";

export const SOCIAL_PROVIDERS = {
  Linkedin: {
    name: "LinkedIn",
    icon: <Linkedin />,
    shareUrl: (config: ShareConfig) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        config.url
      )}`,
  },
  Facebook: {
    name: "Facebook",
    icon: <Facebook />,
    shareUrl: (config: ShareConfig) =>
      `https://www.Facebook.com/sharer.php?u=${encodeURIComponent(config.url)}`,
  },
  Slack: {
    name: "Slack",
    icon: <Slack />,
    shareUrl: (config: ShareConfig) =>
      `https://slack.com/share?url=${encodeURIComponent(
        config.url
      )}&text=${encodeURIComponent(config.title || "")}`,
  },
};
