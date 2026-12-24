import {
  getActiveSearchTerm,
  replaceActiveSearchTerm,
} from '../../../src/common/helpers/searchTerms';

describe('search term helpers', () => {
  it('uses the final non-empty term for autocomplete', () => {
    expect(getActiveSearchTerm('NARUTO Hinata')).toBe('Hinata');
    expect(getActiveSearchTerm('NARUTO ')).toBe('');
  });

  it('replaces only the active term while keeping earlier tags', () => {
    expect(replaceActiveSearchTerm('NARUTO Hina', 'Hinata')).toBe(
      'NARUTO Hinata',
    );
    expect(replaceActiveSearchTerm('NARUTO ', 'Hinata')).toBe('NARUTO Hinata');
  });

  it('replaces a single-term query as before', () => {
    expect(replaceActiveSearchTerm('NARUTO', 'Naruto')).toBe('Naruto');
  });
});
