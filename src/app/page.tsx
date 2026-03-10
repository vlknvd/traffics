import HeaderOffer from '@/components/Header';
import TariffCardsList from '@/components/TariffCardList';
import Image from 'next/image';

export default function Home() {
  return (
    <>
      <HeaderOffer />
      <main className='min-h-screen bg-main pt-19 xs:pt-21 md:pt-25'>
        <div className='mx-auto px-4 py-6 xs:px-5 xs:py-7 md:py-8 lg:max-w-7xl lg:px-6 xl:max-w-304 xl:px-0'>
          <h1 className='font-montserrat font-bold text-white text-2xl xs:text-[28px] md:text-4xl lg:text-5xl leading-tight'>
            Выбери подходящий для себя{' '}
            <span className='text-accent'>тариф</span>
          </h1>
          <div className='mt-6 flex flex-col items-center lg:mt-10 lg:flex-row lg:items-start lg:gap-10 xl:gap-12'>
            <div
              className='
              relative w-25 h-50
              xs:w-31 xs:h-62
              lg:w-95 lg:h-192
              shrink-0 mx-auto lg:mx-0
            '
            >
              <Image
                src='/images/athlete.png'
                alt='Спортсмен на тренировке'
                fill
                priority
                className='object-cover object-top rounded-2xl lg:rounded-3xl'
                sizes='(max-width: 640px) 100px, (max-width: 1024px) 124px, 380px'
              />
            </div>
            <div className='w-full lg:flex-1'>
              <TariffCardsList />
            </div>
          </div>
          <div className='mt-5.5 border border-border rounded-2xl p-3 flex flex-col gap-2.5 xs:mt-6 lg:mt-16.5 lg:p-5 lg:gap-7.5'>
            <div className='text-warranty text-sm font-montserrat font-medium bg-attention border border-warranty px-4.5 py-2.5 text-center rounded-2xl xs:text-lg lg:px-7.5 lg:py-4.5 lg:text-[28px] lg:max-w-116'>
              <span>гарантия возврата 30 дней</span>
            </div>
            <p className='font-montserrat text-[13px] font-normal text-[#dcdcdc] xs:text-sm lg:text-2xl'>
              Мы уверены, что наш план сработает для тебя и ты увидишь видимые
              результаты уже через 4 недели! Мы даже готовы полностью вернуть
              твои деньги в течение 30 дней с момента покупки, если ты не
              получишь видимых результатов.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
