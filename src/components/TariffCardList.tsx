'use client';

import { useState, useEffect } from 'react';

import TariffCard from './TariffCard';
import { calculateDiscount, fetchTariffs, Tariff } from '@/lib/tariffUtils';

export default function TariffCardsList() {
  const [tariffs, setTariffs] = useState<Tariff[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string>('');
  const [checked, setChecked] = useState(false);
  const [showError, setShowError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      try {
        const data = await fetchTariffs();
        if (mounted) {
          setTariffs(data);
          const bestTariff = data.find((t) => t.is_best);
          if (bestTariff) {
            setSelectedId(bestTariff.id);
          }
        }
      } catch (err) {
        if (mounted) {
          setError(
            err instanceof Error ? err.message : 'Ошибка загрузки тарифов',
          );
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      mounted = false;
    };
  }, []);

  const handleBuy = () => {
    if (!checked) {
      setShowError(true);
      return;
    }

    if (!selectedId) {
      alert('Пожалуйста, выберите тариф');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      alert(`Покупка тарифа ${selectedId} успешно оформлена!`);
      setIsSubmitting(false);
    }, 1200);
  };

  if (loading) {
    return <TariffCardsSkeleton />;
  }

  if (error) {
    return (
      <div className='py-16 text-center text-timeLess font-medium'>{error}</div>
    );
  }

  const hasTariffs = tariffs.length > 0;
  const nothingSelected = !selectedId && hasTariffs;

  return (
    <div className='flex flex-col max-w-472 mx-auto'>
      <div className='grid gap-3 xs:gap-4 lg:grid-cols-3 lg:gap-5'>
        {tariffs.map((tariff) => (
          <TariffCard
            key={tariff.id}
            tariff={tariff}
            discount={calculateDiscount(tariff.price, tariff.full_price)}
            isSelected={selectedId === tariff.id}
            onSelect={setSelectedId}
          />
        ))}
        <div className='mt-4 flex items-start gap-4 px-5 py-4 bg-attention rounded-2xl xs:mt-5 lg:col-span-3 lg:mt-6 lg:px-6 lg:py-5'>
          <svg
            className='w-2.5 h-7 shrink-0 mt-1'
            viewBox='0 0 3 17'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              d='M0.348483 10.7481C0.357137 11.3149 0.820118 11.7692 1.38694 11.7692C1.95377 11.7692 2.41675 11.3106 2.42541 10.7481L2.77156 1.41923C2.79319 1.06442 2.66339 0.718269 2.41243 0.45C2.14416 0.164423 1.77204 0 1.38694 0C1.00185 0 0.629733 0.164423 0.361464 0.45C0.110502 0.718269 -0.0193055 1.06442 0.00232915 1.41923L0.348483 10.7481Z'
              fill='#FDB056'
            />
            <path
              d='M1.38462 16.6149C2.14932 16.6149 2.76923 15.995 2.76923 15.2303C2.76923 14.4656 2.14932 13.8457 1.38462 13.8457C0.619913 13.8457 0 14.4656 0 15.2303C0 15.995 0.619913 16.6149 1.38462 16.6149Z'
              fill='#FDB056'
            />
          </svg>
          <p className='font-normal text-xs text-white font-montserrat leading-tight lg:text-base'>
            Следуя плану на 3 месяца и более, люди получают в 2 раза лучший
            результат, чем за 1 месяц
          </p>
        </div>
      </div>
      <div className='mt-6 flex flex-col gap-5 xs:mt-8 lg:mt-10 lg:gap-6'>
        {nothingSelected && (
          <p className='text-center text-sm text-gray-400 lg:text-base'>
            Выберите один из тарифов выше
          </p>
        )}

        <label
          htmlFor='agreement'
          className='
            flex items-start gap-3 cursor-pointer
            max-w-lg mx-auto lg:mx-0 lg:items-center
            rounded-2xl transition-all duration-200
          '
        >
          <div className='relative shrink-0'>
            <input
              id='agreement'
              type='checkbox'
              checked={checked}
              onChange={(e) => {
                setChecked(e.target.checked);
                if (e.target.checked) setShowError(false);
              }}
              className='peer sr-only'
            />
            <div
              className={`
                w-8 h-8 rounded-md border-2 flex items-center justify-center
                transition-all duration-200
                ${checked ? 'border-accent bg-accent/10' : 'border-checkbox'}
                peer-focus-visible:ring-2 peer-focus-visible:ring-accent/40
              `}
            >
              {checked && (
                <svg
                  className='w-5 h-5 text-accent'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                  strokeWidth='3'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M5 13l4 4L19 7'
                  />
                </svg>
              )}
            </div>
          </div>

          <span className='text-xs lg:text-base text-[#cdcdcd] leading-relaxed'>
            Я согласен с{' '}
            <a
              href='#'
              className='underline hover:text-accent transition-colors'
              target='_blank'
              rel='noopener noreferrer'
            >
              офертой рекуррентных платежей
            </a>{' '}
            и{' '}
            <a
              href='#'
              className='underline hover:text-accent transition-colors'
              target='_blank'
              rel='noopener noreferrer'
            >
              Политикой конфиденциальности
            </a>
          </span>
        </label>

        {showError && !checked && (
          <p className='text-timeLess text-sm text-center lg:text-base'>
            Поставьте галочку, чтобы продолжить
          </p>
        )}

        <button
          onClick={handleBuy}
          disabled={!checked || !selectedId || isSubmitting}
          className={`
            w-full max-w-md py-4 px-8 rounded-full font-bold text-lg
            transition-all duration-200 active:scale-[0.98]
            bg-accent text-[#191e1f] lg:max-w-80 lg:text-xl
            disabled:opacity-50 disabled:cursor-not-allowed
            ${isSubmitting ? 'opacity-70 cursor-wait' : ''}
          `}
        >
          {isSubmitting ? 'Оформление...' : 'Купить'}
        </button>

        <p className='text-[10px] lg:text-sm text-[#9b9b9b] font-normal leading-[1.3] text-center lg:text-left max-w-full'>
          Нажимая кнопку «Купить», вы соглашаетесь на разовое списание средств
          для получения пожизненного доступа к приложению. Данные карты будут
          сохранены для возможных будущих покупок дополнительных услуг.
        </p>
      </div>
    </div>
  );
}

function TariffCardsSkeleton() {
  return (
    <div className='flex flex-col max-w-472 mx-auto animate-pulse'>
      <div className='grid gap-3 lg:grid-cols-3 lg:gap-5'>
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className='h-72 bg-cardBg/40 rounded-2xl' />
        ))}
        <div className='mt-4 h-20 bg-attention/30 rounded-2xl lg:col-span-3 lg:mt-6' />
      </div>
      <div className='mt-8 h-40 bg-gray-800/30 rounded-2xl mx-auto w-full max-w-md' />
    </div>
  );
}
