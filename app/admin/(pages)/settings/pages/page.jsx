// app/admin/(pages)/settings/pages/page.jsx
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function PagesSettingsRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/admin/customizer');
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-[300px]">
      <p className="text-sm text-on-surface-variant font-semibold">Redirecting to Page Customizer...</p>
    </div>
  );
}
