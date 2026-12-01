'use client';
import { useEffect } from 'react';
import type {Lang} from '@/lib/experience/content';
export default function Language({lang}:{lang:Lang}){useEffect(()=>{document.documentElement.lang=lang},[lang]);return null}
