import { render, screen } from '@testing-library/react';
import ProjectCard from './ProjectCard';

const base = {
  id: 'x',
  name: 'Demo',
  description: 'A demo project',
  technologiesUsed: ['React'],
};

test('renders a private project without a repository link', () => {
  render(
    <ProjectCard
      {...base}
      deployedAppUrl='https://example.com'
      privateRepo
    />,
  );
  expect(screen.getByRole('heading', { name: 'Demo' })).toBeInTheDocument();
  expect(screen.getAllByRole('link')).toHaveLength(1);
  expect(screen.getByText('projects.private')).toBeInTheDocument();
});

test('renders the repository link when provided', () => {
  render(<ProjectCard {...base} githubRepoUrl='https://github.com/a/b' />);
  expect(screen.getByRole('link')).toHaveAttribute(
    'href',
    'https://github.com/a/b',
  );
});
