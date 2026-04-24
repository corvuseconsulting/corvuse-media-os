import { Asset, Profile, Signal } from "@/lib/domain/types";

function getPain(source: Pick<Signal, "rawText"> | Pick<Asset, "audiencePain">) {
  return "rawText" in source ? source.rawText : source.audiencePain;
}

export function generateHooks(
  item: Pick<Signal, "rawText"> | Pick<Asset, "audiencePain" | "mechanism" | "promise" | "enemy">,
  mechanismName: string
) {
  const pain = getPain(item);
  const mechanism = "mechanism" in item && item.mechanism ? item.mechanism : mechanismName;
  const promise = "promise" in item && item.promise ? item.promise : "clear demand and cleaner growth";
  const enemy = "enemy" in item && item.enemy ? item.enemy : "surface-level content planning";

  return {
    specificResult: `How to fix ${pain.toLowerCase()} without adding more meetings, tools, or founder chaos.`,
    contrarian: `Your problem is not ${enemy.toLowerCase()}. It is a failure to build a repeatable mechanism around demand.`,
    painfulMirror:
      "If every decision still runs through you, you do not have a media system. You have a bottleneck with branding.",
    stakesFrame: `The longer you delay fixing ${pain.toLowerCase()}, the more expensive the company becomes to run.`,
    namedSystem: `The ${mechanism || mechanismName} Method: how founders turn ${pain.toLowerCase()} into ${promise.toLowerCase()}.`
  };
}

export function generateFounderVoice(profile: Profile) {
  return `${profile.companyName} runs on ${profile.mechanismName}, not random content volume.`;
}
