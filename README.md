# Kunaba

Хувийн дасгалжуулагч ба гишүүдийн фитнесс app. https://kunaba.app

- `index.html`, `app.js` — app (нэг хуудас, энгийн JavaScript)
- `vendor/supabase.js` — Supabase-ийн хөтчийн сан (@supabase/supabase-js 2.119.2)
- `db/schema.sql` — өгөгдлийн сангийн бүтэц ба хандах эрх (RLS)
- `tests/` — серверийг орлох жижиг загвартай туршилт: `npm i jsdom && node tests/app.test.js`
- `demo-archive/` — анхны туршилтын загвар

`main` салбар руу орсон өөрчлөлт хэдхэн минутын дотор kunaba.app дээр гарна.
