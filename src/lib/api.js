import { NextResponse } from 'next/server';
import { getCurrentUser } from './auth';

export const json = (data, init = {}) => NextResponse.json(data, { status: 200, ...init });
export const err = (message, status = 400, extra = {}) => NextResponse.json({ error: message, ...extra }, { status });

export async function authUser() {
  const u = await getCurrentUser();
  return u;
}

export function cors(extra = {}) {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, x-api-key, Authorization',
    ...extra,
  };
}