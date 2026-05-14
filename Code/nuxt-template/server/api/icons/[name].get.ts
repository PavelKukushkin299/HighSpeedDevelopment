import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export default defineEventHandler(async (event) => {
    const name = getRouterParam(event, 'name');

    if (!name) {
        throw createError({ statusCode: 400, statusMessage: 'Icon name required' });
    }

    const iconPath = join(process.cwd(), 'assets', 'icons', name);

    try {
        const icon = await readFile(iconPath);
        const ext = name.split('.').pop();
        const contentType = ext === 'svg' ? 'image/svg+xml' : 'image/png';

        setResponseHeaders(event, {
            'Content-Type': contentType,
            'Cache-Control': 'public, max-age=86400'
        });

        return icon;
    } catch {
        throw createError({ statusCode: 404, statusMessage: `Icon not found: ${name}` });
    }
});
