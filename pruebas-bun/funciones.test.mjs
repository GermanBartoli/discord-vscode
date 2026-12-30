import test from 'node:test';
import assert from 'node:assert/strict';
// La extensión se distribuye como CommonJS, pero la fuente TypeScript usa módulos ES.
const ruta = new URL('../src/privacidad.ts', import.meta.url).href;
const lector = process.versions.bun
	? undefined
	: (await import('node:module')).registerHooks({
			load(url, contexto, cargar) {
				return cargar(url, url === ruta ? { ...contexto, format: 'module-typescript' } : contexto);
			},
		});
const { enlaceRepositorio, espacioExcluido } = await import('../src/privacidad.ts').finally(() => lector?.deregister());

test('La URL conserva solo servidor, puerto y ruta de proyectos válidos', () => {
	assert.equal(
		enlaceRepositorio('https://ejemplo.invalid:9443/organizacion/proyecto.git/')?.href,
		'https://ejemplo.invalid:9443/organizacion/proyecto',
	);
	assert.equal(enlaceRepositorio('git@ejemplo.invalid:equipo/privado.git')?.username, '');
	for (const entrada of [undefined, 'sin direccion', 'file:///local/a', 'https://ejemplo.invalid/grupo'])
		assert.equal(enlaceRepositorio(entrada), undefined);
});
test('Un patrón inválido o una carpeta restringida mantiene oculta la actividad del espacio', () => {
	assert.equal(espacioExcluido(['temporal', 'privado'], ['/demo', '/privado']), true);
	assert.equal(espacioExcluido(['['], ['/demo']), true);
	assert.equal(espacioExcluido(['privado'], ['/demo']), false);
});
