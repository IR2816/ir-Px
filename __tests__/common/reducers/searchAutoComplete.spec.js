import { SEARCH_AUTOCOMPLETE } from '../../../src/common/constants/actionTypes';
import searchAutoComplete from '../../../src/common/reducers/searchAutoComplete';

describe('searchAutoComplete reducer', () => {
  it('ignores results for an outdated autocomplete term', () => {
    const state = searchAutoComplete(undefined, {
      type: SEARCH_AUTOCOMPLETE.REQUEST,
      payload: { word: 'Hinata' },
    });

    expect(
      searchAutoComplete(state, {
        type: SEARCH_AUTOCOMPLETE.SUCCESS,
        payload: { word: 'Naruto', items: [{ name: 'Naruto' }] },
      }),
    ).toBe(state);
    expect(
      searchAutoComplete(state, {
        type: SEARCH_AUTOCOMPLETE.FAILURE,
        payload: { word: 'Naruto' },
      }),
    ).toBe(state);
  });

  it('stores results for the current autocomplete term', () => {
    const state = searchAutoComplete(undefined, {
      type: SEARCH_AUTOCOMPLETE.REQUEST,
      payload: { word: 'Hinata' },
    });
    const updatedState = searchAutoComplete(state, {
      type: SEARCH_AUTOCOMPLETE.SUCCESS,
      payload: { word: 'Hinata', items: [{ name: 'Hinata' }], timestamp: 1 },
    });

    expect(updatedState.items).toEqual([{ name: 'Hinata' }]);
    expect(updatedState.loading).toBe(false);
    expect(updatedState.loaded).toBe(true);
  });
});
