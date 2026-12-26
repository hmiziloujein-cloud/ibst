import next from 'eslint-config-next/core-web-vitals';

const config = [{ ignores: ['.next/**', '.data/**'] }, ...next];
export default config;
