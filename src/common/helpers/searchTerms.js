export const getActiveSearchTerm = (searchText) => {
  const match = (searchText || '').match(/\S+$/);
  return match ? match[0] : '';
};

export const replaceActiveSearchTerm = (searchText, suggestion) => {
  const source = searchText || '';
  const match = source.match(/\S+$/);
  return match
    ? `${source.slice(0, match.index)}${suggestion}`
    : `${source}${suggestion}`;
};
