export const captioncraft = {
  name: 'CaptionCraft',
  division: 'CHANSO Software',
  description: 'Desktop software developed by CHANSO for editing subtitles, styling captions, and exporting captioned videos on Windows.',
  candidateVersion: '1.0.0',
  platform: 'Windows x64',
  supportKey: 'captioncraft',
  supportLabel: 'CaptionCraft support',
  repository: 'https://github.com/meanup88/captioncraft-releases',
  icon: 'software/captioncraft/app-icon.webp',
  screenshots: [
    {
      file: 'software/captioncraft/style-studio.webp', width: 1280, height: 820,
      alt: 'CaptionCraft Style Studio with caption font and outline controls beside a portrait preview of a synthetic video',
      caption: 'Style Studio with a caption preview',
    },
    {
      file: 'software/captioncraft/subtitle-studio.webp', width: 1280, height: 820,
      alt: 'CaptionCraft Subtitle Studio showing three demo subtitles with start times, end times, and validation status',
      caption: 'Subtitle Studio with sample cues',
    },
  ],
} as const;

type ReleaseRecord = {
  version: string;
  sha256: string;
  checks: { launch: boolean; playback: boolean; security: boolean; distribution: boolean };
};

// Populate only for the exact ZIP that passed the release checklist and is published in the distribution repository.
const publishedRelease: ReleaseRecord | null = null;

export function getCaptionCraftRelease(record: ReleaseRecord | null = publishedRelease) {
  if (!record) return undefined;
  const { version, sha256, checks } = record;
  if (checks.launch !== true || checks.playback !== true || checks.security !== true || checks.distribution !== true) return undefined;
  if (!/^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/.test(version) || !/^[a-f\d]{64}$/i.test(sha256)) return undefined;

  const tag = `v${version}`;
  const filename = `CaptionCraft-${version}-Windows-x64.zip`;
  return {
    version,
    sha256: sha256.toLowerCase(),
    filename,
    releaseUrl: `${captioncraft.repository}/releases/tag/${tag}`,
    downloadUrl: `${captioncraft.repository}/releases/download/${tag}/${filename}`,
  };
}
