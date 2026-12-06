import type { TechnologyCardProps } from '../../types';

function TechnologyCard({ name, Icon = undefined }: TechnologyCardProps) {
  return (
    <li className='ha-chip'>
      {Icon && <Icon aria-hidden='true' />}
      <span>{name}</span>
    </li>
  );
}

export default TechnologyCard;
