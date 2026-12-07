import { notFound, redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

// Live: guard catch-all di area /dashboard.
//  - /dashboard/<apa pun kecuali "member"> (sedalam apa pun) -> 307 /dashboard/member
//  - /dashboard/member/<tak dikenal> -> 404
// Rute statis (dashboard/member/**, dashboard/page.js) selalu menang atas pola ini.
export default async function DashboardRestPage({ params }) {
  const { rest } = await params;
  if ((rest || [])[0] === 'member') notFound();
  redirect('/dashboard/member');
}