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
  color = FALLBACK_COLOR,
  privateRepo = false,
  challenge = false,
}: ProjectCardProps) {
  const { t } = useTranslation();
  const hasActions = Boolean(deployedAppUrl || githubRepoUrl || privateRepo);

  return (
    <article className='card' style={{ '--cor': color } as CSSProperties}>
      <div className='card-top'>
        {thumbnail && (
          <img
            src={thumbnail}
            alt=''
            width='48'
            height='48'
            loading='lazy'
            decoding='async'
            className='badge'
          />
        )}
        <div>
          <h3>{name}</h3>
          {deployedAppUrl && (
            <span className='status'>{t('projects.live')}</span>
          )}
          {challenge && (
            <span className='label'>{t('projects.challenge')}</span>
          )}
        </div>
      </div>

      <p>{description}</p>

      <ul className='tags' aria-label={t('projects.stack')}>
        {technologiesUsed.map(technology => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>

      {hasActions && (
        <div className='card-actions'>
          {deployedAppUrl && (
            <a
              href={deployedAppUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='btn btn-glass btn-sm'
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
              className='btn btn-glass btn-sm'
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
