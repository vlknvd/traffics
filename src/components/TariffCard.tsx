'use client';

import { getDisplayText, Tariff } from '@/lib/tariffUtils';

interface TariffCardProps {
  tariff: Tariff;
  discount: number;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export default function TariffCard({
  tariff,
  discount,
  isSelected,
  onSelect,
}: TariffCardProps) {
  const isBest = tariff.is_best;

  const cardClasses = [
    'relative w-full',
    'flex flex-row items-center justify-between',
    'mx-auto bg-cardBg',
    'border-2 rounded-2xl overflow-hidden',
    'font-montserrat',
    'px-5 py-5 xs:px-7.5',
    'lg:rounded-[40px] lg:px-4.5',

    isBest ? 'border-accent' : 'border-border',

    isBest
      ? 'lg:col-span-3 lg:pt-8.5 lg:justify-center lg:gap-10'
      : 'lg:pt-17.5 lg:flex-col',
  ].join(' ');

  return (
    <div
      role='button'
      tabIndex={0}
      onClick={() => onSelect(tariff.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(tariff.id);
        }
      }}
      aria-pressed={isSelected}
      aria-label={`Тариф ${tariff.period} за ${tariff.price} ₽${isBest ? ' — лучший выбор' : ''}`}
      className={`${cardClasses} cursor-pointer transition-all hover:brightness-105 active:brightness-95`}
    >
      <div className='flex flex-col'>
        <h3
          className='
            text-white font-medium
            text-base xs:text-lg lg:text-[26px]
            mb-3 xs:mb-4 lg:mb-0
          '
        >
          {tariff.period}
        </h3>

        <div className='flex flex-col items-start'>
          <div
            className={`
              flex items-baseline gap-2 font-semibold
              text-3xl xs:gap-3 xs:text-[34px] lg:text-[50px]
              ${isBest ? 'text-accent' : 'text-white'}
            `}
          >
            <span>{tariff.price}</span>
            <span className='text-2xl lg:text-4xl'>₽</span>
          </div>

          {tariff.full_price && tariff.full_price !== tariff.price && (
            <div
              className='
                self-end font-normal text-sm text-oldPrice line-through
                xs:text-base lg:text-2xl
              '
            >
              {tariff.full_price} ₽
            </div>
          )}
        </div>
      </div>

      <div>
        <div
          className={`absolute top-0 ${tariff.is_best ? 'right-3.5' : 'right-7.5'} flex items-center gap-2 text-white text-xs font-medium xs:text-base lg:left-12.5 lg:flex lg:justify-between lg:text-[22px] lg:gap-0`}
        >
          <div
            className='
                 bg-discount px-1.5 py-0.5 rounded-tl-0 rounded-tr-0 rounded-bl-md rounded-br-md
             '
          >
            -{discount}%
          </div>

          {tariff.is_best && (
            <div
              className='
                 text-accent
                 '
            >
              хит!
            </div>
          )}
        </div>

        <p className='font-normal text-sm text-white max-w-27.5 lg:text-base lg:max-w-full'>
          {getDisplayText(tariff)}
        </p>
      </div>
    </div>
  );
}
