
import api from './api';

export interface HomePooja {
  id: number | string;
  name: string;
  description: string;
  image: string;
  date: string;
  day: string;
  price: string;
  duration: string;
  time: string;
  mandir: string;
  benefits: string[];
}

const getImageUrl = (imagePath?: string) => {
  if (!imagePath) return '';

  if (/^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  const baseURL = api.defaults.baseURL || '';
  const serverURL = baseURL.replace(/\/api\/?$/, '');

  return `${serverURL}/${imagePath.replace(/^\/+/, '')}`;
};

export const getHomePoojas = async (): Promise<HomePooja[]> => {
  const response = await api.get('/poojas');

  const items = response.data?.poojas || [];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const sortedItems = [...items].sort((a: any, b: any) => {
    return (
      new Date(a.pooja_date).getTime() -
      new Date(b.pooja_date).getTime()
    );
  });

  const upcoming = sortedItems.filter((item: any) => {
    if (!item.pooja_date) return false;

    const date = new Date(item.pooja_date);
    date.setHours(0, 0, 0, 0);

    return date >= today;
  });

  const selectedItems = (
    upcoming.length >= 4
      ? upcoming
      : [
          ...upcoming,
          ...sortedItems.filter(
            (item: any) =>
              !upcoming.some(
                (upcomingItem: any) =>
                  upcomingItem.pooja_id === item.pooja_id,
              ),
          ),
        ]
  ).slice(0, 4);

  return selectedItems.map((item: any, index: number) => {
    const date = item.pooja_date
      ? new Date(item.pooja_date)
      : null;

    return {
      id: item.pooja_id || index + 1,
      name: item.name || 'Upcoming Pooja',
      description:
        item.description || 'No description available.',
      image: getImageUrl(item.image_url),
      date: date
        ? date.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })
        : 'Date not available',
      day: date
        ? date.toLocaleDateString('en-IN', {
            weekday: 'long',
          })
        : '',
      price: item.price ? String(item.price) : '0',
      duration: item.duration || 'Not specified',
      time: item.pooja_time || 'Not specified',
      mandir: item.mandir_details || 'Varahi Devi Mandir',
      benefits: Array.isArray(item.benefits)
        ? item.benefits
        : [],
    };
  });
};
