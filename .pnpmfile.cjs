// ESLint necesita la API clásica de TypeScript. El compilador del proyecto usa la versión 7.
module.exports = {
	hooks: {
		readPackage(paquete) {
			if (
				(paquete.name === 'typescript-eslint' || paquete.name.startsWith('@typescript-eslint/')) &&
				paquete.peerDependencies?.typescript === '>=4.8.4 <6.1.0'
			) {
				delete paquete.peerDependencies.typescript;
				paquete.dependencies = { ...paquete.dependencies, typescript: '6.0.3' };
			}

			return paquete;
		},
	},
};
