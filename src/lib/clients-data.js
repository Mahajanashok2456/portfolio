import { unstable_cache } from 'next/cache';
import connectDB from '@/lib/db';
import Client from '@/models/Client';

export const fallbackClients = [
  {
    title: 'Relicus',
    subtitle: 'Brand Identity',
    description: 'A modern brand/product-focused website designed with a strong visual identity and performance-first architecture.',
    link: 'https://www.relicus.in/',
    image: '/relicus-preview.png',
    tags: ['React', 'Modern UI/UX', 'Responsive', 'SEO'],
  },
  {
    title: '1x Urban Services',
    subtitle: 'Home Services Platform',
    description: 'A comprehensive home services marketplace in Hyderabad offering deep cleaning, pest control, and maintenance with a seamless booking experience.',
    link: 'https://1xurbanservices.com',
    image: null,
    tags: ['React', 'Next.js', 'Service Booking', 'SEO'],
  },
  {
    title: 'TRYITTECH',
    subtitle: 'IT Staffing & Recruitment',
    description: 'A professional staffing and IT recruitment platform designed to connect top-tier talent with industry-leading organizations through strategic headhunting.',
    link: 'https://www.tryittech.in/',
    image: null,
    tags: ['Full Stack', 'Recruitment Portal', 'Modern UI', 'Responsive'],
  },
];

export const getCachedClients = unstable_cache(
  async () => {
    if (!process.env.MONGODB_URI) {
      return fallbackClients;
    }

    try {
      await connectDB();
      const clients = await Client.find({}).sort({ createdAt: -1 }).lean();
      if (!clients || clients.length === 0) {
        return fallbackClients;
      }
      return clients.map((client) => ({
        ...client,
        _id: client._id?.toString(),
        createdAt: client.createdAt ? new Date(client.createdAt).toISOString() : undefined,
        updatedAt: client.updatedAt ? new Date(client.updatedAt).toISOString() : undefined,
      }));
    } catch (error) {
      console.error('Error fetching cached clients:', error);
      return fallbackClients;
    }
  },
  ['clients-list'],
  {
    tags: ['clients'],
    revalidate: 3600,
  }
);
