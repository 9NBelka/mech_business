
// Fix: Import React to resolve ReactNode namespace errors
import React from 'react';

export interface Product {
  id: string;
  name: string;
  domain: string;
  description: string;
  icon: React.ReactNode;
  category: 'platform' | 'crm' | 'ai' | 'app' | 'hub';
  ctaLabel?: string;
}

export interface Value {
  title: string;
  description: string;
  icon: React.ReactNode;
}