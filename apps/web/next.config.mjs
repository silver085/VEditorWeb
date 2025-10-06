import nextTranspileModules from 'next-transpile-modules';

const withTM = nextTranspileModules([
  '@v-editor/core-vg88',
  '@v-editor/midi-io'
]);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
};

export default withTM(nextConfig);
