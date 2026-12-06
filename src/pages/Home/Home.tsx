import { useTranslation } from 'react-i18next';
import { FiArrowDown, FiFileText, FiMail, FiMapPin } from 'react-icons/fi';
import { LuGraduationCap } from 'react-icons/lu';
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
import Particles from '../../components/Particles/Particles';
import { CvProvider, useCv } from '../../components/CvDialog/CvDialog';

const GITHUB_URL = 'https://github.com/mateuseap';

function SkillGroup({
  title,
  items,
}: {
  title: string;
  items: Array<TechnologyCardProps>;
}) {
  return (
    <div className='skill-group card'>
      <h3>{title}</h3>
      <ul className='skill-list'>
        {items.map(tech => (
          <TechnologyCard key={tech.name} {...tech} />
        ))}
      </ul>
    </div>
  );
}

function Home() {
  const { t } = useTranslation();
  const { openCv } = useCv();

  return (
    <>
      <a href='#main' className='sr-only-focusable'>
        {t('nav.skip')}
      </a>
      <div className='page-lights' aria-hidden='true' />
      <Particles />
      <Header />

      <main id='main'>
        <section id='top' className='hero' aria-labelledby='hero-title'>
          <div className='page hero-rise'>
            <img
              src={PROFILE_PICTURE_URL}
              alt='Mateus Elias'
              className='hero-avatar'
              width='112'
              height='112'
              draggable='false'
            />
            <h1 id='hero-title' className='display'>
              Mateus Elias
            </h1>
            <p className='eyebrow'>{t('hero.role')}</p>
            <p className='lede' style={{ marginInline: 'auto' }}>
              {t('hero.bio')}
            </p>
            <div className='hero-meta'>
              <span>
                <LuGraduationCap aria-hidden='true' />
                {t('hero.education')}
              </span>
              <span>
                <FiMapPin aria-hidden='true' />
                {t('hero.location')}
              </span>
            </div>
            <div className='hero-actions'>
              <button type='button' className='btn btn-acc' onClick={openCv}>
                <FiFileText aria-hidden='true' />
                {t('footer.cv')}
              </button>
              <a href={`mailto:${CONTACT_EMAIL}`} className='btn btn-glass'>
                <FiMail aria-hidden='true' />
                {t('footer.contact')}
              </a>
              <a
                href={BLOG_URL}
                className='btn btn-glass'
                target='_blank'
                rel='noopener noreferrer'
              >
                Blog
              </a>
            </div>
            <ul
              className='hero-social'
              aria-label={t('hero.profiles')}
              style={{ listStyle: 'none', padding: 0 }}
            >
              {SOCIAL_MEDIAS.map(({ url, Icon, label }) => (
                <li key={url}>
                  <a
                    href={url}
                    className='icon-btn'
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
            className='icon-btn'
            aria-label={t('nav.skills')}
            style={{ marginTop: 40 }}
          >
            <FiArrowDown aria-hidden='true' />
          </a>
          <div className='hero-glow' aria-hidden='true' />
        </section>

        <section id='skills' className='section' aria-labelledby='skills-title'>
          <div className='page'>
            <div className='section-head'>
              <p className='eyebrow'>{t('skills.eyebrow')}</p>
              <h2 id='skills-title' className='h2'>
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
          className='section'
          aria-labelledby='projects-title'
        >
          <div className='page'>
            <div className='section-head'>
              <p className='eyebrow'>{t('projects.eyebrow')}</p>
              <h2 id='projects-title' className='h2'>
                {t('projects.title')}
              </h2>
            </div>
            <ul className='card-grid'>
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
            <p
              style={{
                marginTop: 40,
                textAlign: 'center',
                color: 'var(--muted)',
              }}
            >
              {t('projects.seeMore')}{' '}
              <a
                href={GITHUB_URL}
                target='_blank'
                rel='noopener noreferrer'
                style={{
                  color: 'var(--accent-text)',
                  textDecoration: 'underline',
                  textUnderlineOffset: 4,
                }}
              >
                @mateuseap
              </a>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function HomePage() {
  return (
    <CvProvider>
      <Home />
    </CvProvider>
  );
}

export default HomePage;
