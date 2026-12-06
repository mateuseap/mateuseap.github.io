// Halora ships types per subpath, but CRA's TypeScript uses classic node
// resolution, which ignores the package `exports` map. Re-export them here.
declare module '@originlabsbr/halora/theme' {
  export * from '@originlabsbr/halora/dist/js/theme';
}
declare module '@originlabsbr/halora/particles' {
  export * from '@originlabsbr/halora/dist/js/particles';
}
declare module '@originlabsbr/halora/dialog' {
  export * from '@originlabsbr/halora/dist/js/dialog';
}
declare module '@originlabsbr/halora/header' {
  export * from '@originlabsbr/halora/dist/js/header';
}
declare module '@originlabsbr/halora/css';
