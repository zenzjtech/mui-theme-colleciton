export { dracula } from './themes/dracula';
export { solarizedDark } from './themes/solarized-dark';
export { solarizedLight } from './themes/solarized-light';
export { nord } from './themes/nord';
export { monokai } from './themes/monokai';
export { githubDark } from './themes/github-dark';

// Export all themes as a collection
export const allThemes = {
  dracula: require('./themes/dracula').dracula,
  solarizedDark: require('./themes/solarized-dark').solarizedDark,
  solarizedLight: require('./themes/solarized-light').solarizedLight,
  nord: require('./themes/nord').nord,
  monokai: require('./themes/monokai').monokai,
  githubDark: require('./themes/github-dark').githubDark,
};
