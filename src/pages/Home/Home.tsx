import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FiArrowDown, FiFileText, FiMail, FiMapPin } from 'react-icons/fi';
import { LuGraduationCap } from 'react-icons/lu';
import { startParticles } from '@originlabsbr/halora/particles';
import {
  BLOG_URL,
  CONTACT_EMAIL,
  FRAMEWORKS_AND_TECHNOLOGIES,
  PLATFORM_AND_DEVOPS,
  PROFILE_PICTURE_URL,
  PROGRAMMING_LANGUAGES,
  PROJECTS,
  SOCIAL_MEDIAS,
} from '../../constants';
import type { TechnologyCardProps } from '../../types';
import Header from '../../components/Header/Header';
import ProjectCard from '../../components/ProjectCard/ProjectCard';
import TechnologyCard from '../../components/TechnologyCard/TechnologyCard';
import Footer from '../../components/Footer/Footer';
import CvDialog, { CV_DIALOG_ID } from '../../components/CvDialog/CvDialog';

const GITHUB_URL = 'https://github.com/mateuseap';

function SkillGroup({
  title,
  items,
}: {
  title: string;
  items: Array<TechnologyCardProps>;
}) {
  return (
    <div className='skill-group ha-card ha-card--glass'>
      <h3 className='ha-eyebrow ha-eyebrow--plain'>{title}</h3>
      <ul className='ha-chip-list'>
        {items.map(tech => (
          <TechnologyCard key={tech.name} {...tech} />
        ))}
      </ul>
    </div>
  );
}

/**
 * A page drawn on the client (dev server, another language) has no target to
 * scroll to when the browser parses `/#projects`. Jump there once the sections exist, and again
 * after load in case images or fonts moved the layout. The `#cv` dialog
 * link is handled by Halora and is not a scroll target.
 */
function useHashScroll() {
  useEffect(() => {
    const target = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      return id && id !== CV_DIALOG_ID ? document.getElementById(id) : null;
    };
    const jump = () =>
      target()?.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
    jump();
    if (document.readyState === 'complete') return undefined;
    window.addEventListener('load', jump, { once: true });
    return () => window.removeEventListener('load', jump);
  }, []);
}

function Home() {
  const { t } = useTranslation();
  useHashScroll();

  useEffect(() => startParticles({ canvas: '.ha-particles' }), []);

  return (
    <>
      <a href='#main' className='ha-skip-link'>
        {t('nav.skip')}
      </a>
      <div className='ha-page-lights' aria-hidden='true' />
      <canvas className='ha-particles' aria-hidden='true' />
      <Header />

      <main id='main'>
        <section id='top' className='hero' aria-labelledby='hero-title'>
          <div className='ha-container hero-rise'>
            <img
              src={PROFILE_PICTURE_URL}
              alt='Mateus Elias'
              className='hero-avatar'
              width='112'
              height='112'
              draggable='false'
            />
            <h1 id='hero-title' className='ha-display'>
              Mateus Elias
            </h1>
            <p className='ha-eyebrow ha-eyebrow--plain'>{t('hero.role')}</p>
            <p className='ha-lede'>{t('hero.bio')}</p>
            <ul className='ha-meta ha-meta--nowrap hero-meta'>
              <li className='ha-meta__item'>
                <LuGraduationCap aria-hidden='true' />
                <span className='ha-meta__long'>{t('hero.education')}</span>
                <span className='ha-meta__short'>
                  {t('hero.educationShort')}
                </span>
              </li>
              <li className='ha-meta__item'>
                <FiMapPin aria-hidden='true' />
                {t('hero.location')}
              </li>
            </ul>
            <div className='ha-button-group ha-button-group--center ha-button-group--cols hero-actions'>
              <button
                type='button'
                className='ha-button ha-button--primary'
                data-ha-dialog-open={CV_DIALOG_ID}
              >
                <FiFileText aria-hidden='true' />
                {t('footer.cv')}
              </button>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className='ha-button ha-button--secondary'
              >
                <FiMail aria-hidden='true' />
                {t('footer.contact')}
              </a>
              <a
                href={BLOG_URL}
                className='ha-button ha-button--secondary'
                target='_blank'
                rel='noopener noreferrer'
              >
                Blog
              </a>
            </div>
            <ul className='hero-social' aria-label={t('hero.profiles')}>
              {SOCIAL_MEDIAS.map(({ url, Icon, label }) => (
                <li key={url}>
                  <a
                    href={url}
                    className='ha-icon-button'
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={label}
                    title={label}
                  >
                    <Icon aria-hidden='true' />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <a
            href='#skills'
            className='ha-icon-button hero-more'
            aria-label={t('nav.skills')}
          >
            <FiArrowDown aria-hidden='true' />
          </a>
          <div className='ha-glow' aria-hidden='true' />
        </section>

        <section
          id='skills'
          className='ha-section'
          aria-labelledby='skills-title'
        >
          <div className='ha-container'>
            <div className='ha-section-heading ha-section-heading--center'>
              <p className='ha-eyebrow ha-eyebrow--plain'>
                {t('skills.eyebrow')}
              </p>
              <h2 id='skills-title' className='ha-h2'>
                {t('skills.title')}
              </h2>
            </div>
            <div className='skill-groups'>
              <SkillGroup
                title={t('skills.languages')}
                items={PROGRAMMING_LANGUAGES}
              />
              <SkillGroup
                title={t('skills.frameworks')}
                items={FRAMEWORKS_AND_TECHNOLOGIES}
              />
              <SkillGroup
                title={t('skills.platform')}
                items={PLATFORM_AND_DEVOPS}
              />
            </div>
          </div>
        </section>

        <section
          id='projects'
          className='ha-section'
          aria-labelledby='projects-title'
        >
          <div className='ha-container'>
            <div className='ha-section-heading ha-section-heading--center'>
              <p className='ha-eyebrow ha-eyebrow--plain'>
                {t('projects.eyebrow')}
              </p>
              <h2 id='projects-title' className='ha-h2'>
                {t('projects.title')}
              </h2>
            </div>
            <ul className='ha-card-grid'>
              {PROJECTS.map(project => (
                <li key={project.id}>
                  <ProjectCard
                    {...project}
                    description={t(`projects.items.${project.id}`, {
                      defaultValue: project.description,
                    })}
                  />
                </li>
              ))}
            </ul>
            <p className='see-more'>
              {t('projects.seeMore')}{' '}
              <a
                href={GITHUB_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='ha-link'
              >
                @mateuseap
              </a>
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <CvDialog />
    </>
  );
}

export default Home;
