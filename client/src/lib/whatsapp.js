import { siteConfig } from '../data/siteConfig';

export const DEFAULT_WA_MESSAGE =
  'Hello! I visited your portfolio and would like to discuss a project. Can you help me?';

/** Build a wa.me link with an optional pre-filled message. */
export function waLink(message = DEFAULT_WA_MESSAGE) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const serviceMessage = (service) =>
  `Hello! I visited your portfolio and I'm interested in your ${service} service. Can we discuss my project?`;

export const projectMessage = (project) =>
  `Hello! I saw the ${project} project in your portfolio and I'd like something similar for my business. Can we talk?`;
