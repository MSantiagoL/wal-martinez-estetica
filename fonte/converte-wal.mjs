import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

mkdirSync('public/img', { recursive: true });

const src = 'fonte/wal-perfil.jpg';
await sharp(src).resize({ width: 640, withoutEnlargement: true }).webp({ quality: 86 }).toFile('public/img/wal-perfil.webp');
await sharp(src).resize(640, 800, { fit: 'cover', position: 'attention', withoutEnlargement: true }).webp({ quality: 84 }).toFile('public/img/wal-perfil-v.webp');
await sharp(src).resize(640, 640, { fit: 'cover', position: 'attention', withoutEnlargement: true }).webp({ quality: 84 }).toFile('public/img/wal-perfil-q.webp');
console.log('ok');
