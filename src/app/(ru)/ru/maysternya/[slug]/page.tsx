import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MAKERS } from '@/data/chocolateData';
import MakerProfileView, { buildMakerProfileMetadata } from '@/components/MakerProfileView';

interface RuMakerPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return MAKERS.map((m) => ({
    slug: m.slug,
  }));
}

export async function generateMetadata({ params }: RuMakerPageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildMakerProfileMetadata(slug, 'ru');
}

export default async function RuMakerProfilePage({ params }: RuMakerPageProps) {
  const { slug } = await params;
  const maker = MAKERS.find((m) => m.slug === slug);
  if (!maker) {
    notFound();
  }

  return <MakerProfileView maker={maker} lang="ru" />;
}
