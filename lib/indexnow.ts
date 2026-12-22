import { SITE_URL } from '@/lib/site-config';

export const INDEXNOW_KEY = 'a4f8c2d91e7b4a339d108c5f2e6b1a94';

export interface IndexNowSubmitResult {
  success: boolean;
  status: number;
  submittedUrlsCount: number;
  sampleUrls: string[];
}

export async function submitUrlsToIndexNow(rawUrls: string[]): Promise<IndexNowSubmitResult> {
  const urlList = Array.from(
    new Set(
      (rawUrls || [])
        .filter((u): u is string => typeof u === 'string' && u.startsWith(SITE_URL))
    )
  ).slice(0, 10000);

  if (urlList.length === 0) {
    return {
      success: false,
      status: 0,
      submittedUrlsCount: 0,
      sampleUrls: [],
    };
  }

  const host = new URL(SITE_URL).hostname;
  if (!host || host === 'localhost' || host === '127.0.0.1') {
    return {
      success: false,
      status: 0,
      submittedUrlsCount: 0,
      sampleUrls: [],
    };
  }

  const payload = {
    host,
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    urlList,
  };

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });

    return {
      success: res.ok || res.status === 200 || res.status === 202,
      status: res.status,
      submittedUrlsCount: urlList.length,
      sampleUrls: urlList.slice(0, 5),
    };
  } catch (error) {
    console.error('IndexNow network error:', error);
    return {
      success: false,
      status: 0,
      submittedUrlsCount: 0,
      sampleUrls: [],
    };
  }
}
