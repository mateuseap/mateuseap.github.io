import { type IconType } from 'react-icons';

export interface ProjectCardProps {
  id: string;
  name: string;
  description?: string;
  githubRepoUrl?: string;
  deployedAppUrl?: string;
  technologiesUsed: Array<string>;
  thumbnail?: string;
  /** Rounded tile behind logos that disappear on a theme (any CSS color). */
  thumbnailBg?: string;
  /** Per-project color: drives the corner wash and the badge glow. */
  color?: string;
  /** The source code exists but is not public, so no repo link is shown. */
  privateRepo?: boolean;
  /** Hiring-process take-home challenge, labelled as such on the card. */
  challenge?: boolean;
}

export interface TechnologyCardProps {
  name: string;
  Icon?: IconType | undefined;
  /** Fallback glyph shown in a neutral badge when no brand icon exists. */
  monogram?: string;
}
