export default async function handler(req:any, res:any) {
  if (req.method !== 'POST') return res.status(405).end();
  console.log('Contact form:', req.body);
  return res.status(200).json({ ok: true });
}
