import type { TechnologyCardProps } from '../../types';

function TechnologyCard({
  name,
  Icon = undefined,
  monogram = undefined,
}: TechnologyCardProps) {
  return (
    <li className='ha-chip'>
      {Icon ? (
        <Icon aria-hidden='true' />
      ) : (
        monogram && (
          <span className='chip-mono' aria-hidden='true'>
            {monogram}
          </span>
        )
      )}
      <span>{name}</span>
    </li>
  );
}

export default TechnologyCard;
