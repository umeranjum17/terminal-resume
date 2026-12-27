import { profile } from "@/content/profile";

/** Tags an outbound link so the destination can tell the visit came from this site. */
export function withUtm(url: string) {
  const tagged = new URL(url);
  tagged.searchParams.set("utm_source", profile.website);
  tagged.searchParams.set("utm_medium", "referral");
  tagged.searchParams.set("utm_campaign", "resume");
  return tagged.toString();
}
