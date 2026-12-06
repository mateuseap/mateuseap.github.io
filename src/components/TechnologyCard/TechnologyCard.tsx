import type { TechnologyCardProps } from '../../types';

function TechnologyCard({ name, Icon = undefined }: TechnologyCardProps) {
  return (
    <li className='chip'>
      {Icon && <Icon aria-hidden='true' className='shrink-0' />}
      <span>{name}</span>
    </li>
  );
}

export default TechnologyCard;
