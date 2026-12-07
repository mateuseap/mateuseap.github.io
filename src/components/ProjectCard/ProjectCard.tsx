import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { AiFillGithub } from 'react-icons/ai';
import { FiArrowUpRight, FiLock } from 'react-icons/fi';
import type { ProjectCardProps } from '../../types';

const FALLBACK_COLOR = '#ff4d00';

function ProjectCard({
  name,
  description,
  githubRepoUrl = undefined,
  deployedAppUrl = undefined,
  technologiesUsed,
  thumbnail,
  thumbnailTile = false,
  thumbnailBg = undefined,
  color = FALLBACK_COLOR,
  privateRepo = false,
  challenge = false,
}: ProjectCardProps) {
  const { t } = useTranslation();
  const hasActions = Boolean(deployedAppUrl || githubRepoUrl || privateRepo);

  return (
    <article
      className='project-card ha-card ha-card--glass ha-card--wash'
      style={{ '--ha-cor': color } as CSSProperties}
    >
      <div className='ha-card__header'>
        {thumbnail && (
          <span
            className={`ha-media project-media${
              thumbnailTile ? ' ha-media--transparent project-media--tile' : ''
            }`}
            style={
              thumbnailBg
                ? ({ '--ha-media-bg': thumbnailBg } as CSSProperties)
                : undefined
            }
          >
            <img
              src={thumbnail}
              alt=''
              width='48'
              height='48'
              loading='lazy'
              decoding='async'
            />
          </span>
        )}
        <div>
          <h3 className='ha-card__title'>{name}</h3>
          {deployedAppUrl && (
            <span className='ha-badge ha-badge--live'>
              {t('projects.live')}
            </span>
          )}
          {challenge && (
            <span className='ha-tag card-label'>{t('projects.challenge')}</span>
          )}
        </div>
      </div>

      <p className='ha-card__text'>{description}</p>

      <ul className='ha-chip-list card-tags' aria-label={t('projects.stack')}>
        {technologiesUsed.map(technology => (
          <li key={technology} className='ha-tag'>
            {technology}
          </li>
        ))}
      </ul>

      {hasActions && (
        <div className='ha-card__footer'>
          {deployedAppUrl && (
            <a
              href={deployedAppUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='ha-button ha-button--secondary ha-button--sm'
              aria-label={`${t('projects.visit')} ${name}`}
            >
              {t('projects.visit')}
              <FiArrowUpRight aria-hidden='true' />
            </a>
          )}
          {githubRepoUrl && (
            <a
              href={githubRepoUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='ha-button ha-button--secondary ha-button--sm'
              aria-label={`${t('projects.code')} ${name}`}
            >
              <AiFillGithub aria-hidden='true' />
              {t('projects.code')}
            </a>
          )}
          {!githubRepoUrl && privateRepo && (
            <span className='private-note'>
              <FiLock aria-hidden='true' />
              {t('projects.private')}
            </span>
          )}
        </div>
      )}
    </article>
  );
}

export default ProjectCard;
