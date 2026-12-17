import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MAKERS } from '@/data/chocolateData';
import MakerProfileView, { buildMakerProfileMetadata } from '@/components/MakerProfileView';

interface MakerPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return MAKERS.map((m) => ({
    slug: m.slug,
  }));
}

export async function generateMetadata({ params }: MakerPageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildMakerProfileMetadata(slug, 'uk');
}

export default async function MakerProfilePage({ params }: MakerPageProps) {
  const { slug } = await params;
  const maker = MAKERS.find((m) => m.slug === slug);
  if (!maker) {
    notFound();
  }

  return <MakerProfileView maker={maker} lang="uk" />;
}
