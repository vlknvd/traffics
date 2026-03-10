export interface Tariff {
  id: string;
  period: string;
  price: number;
  full_price: number;
  is_best: boolean;
  text: string;
}

export const shortTextOverrides: Record<string, string> = {
  Навсегда: 'Всегда быть в форме',
  '3 месяца': 'Привести тело в порядок',
  '1 месяц': 'Получить первые результаты',
  '1 неделя': 'Чтобы просто начать',
};

export function getDisplayText(tariff: Tariff): string {
  if (tariff.period in shortTextOverrides) {
    return shortTextOverrides[tariff.period];
  }
  return tariff.text;
}

export function calculateDiscount(price: number, fullPrice: number): number {
  if (fullPrice <= 0) return 0;
  return Math.round(((fullPrice - price) / fullPrice) * 100);
}

export async function fetchTariffs(
  options: RequestInit = { cache: 'no-store' },
): Promise<Tariff[]> {
  const response = await fetch(
    'https://t-core.fit-hub.pro/Test/GetTariffs',
    options,
  );

  if (!response.ok) {
    throw new Error(
      `Не удалось загрузить тарифы: ${response.status} ${response.statusText}`,
    );
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('Некорректный формат ответа от сервера');
  }

  console.log(data);

  return data as Tariff[];
}

export function getDefaultSelectedTariffId(tariffs: Tariff[]): string {
  const best = tariffs.find((t) => t.is_best);
  if (best) return best.id;
  return tariffs[0]?.id || '';
}
