import { SEARCH_AUTOCOMPLETE } from '../constants/actionTypes';

export function fetchSearchAutoCompleteSuccess(items, word) {
  return {
    type: SEARCH_AUTOCOMPLETE.SUCCESS,
    payload: {
      items,
      word,
      timestamp: Date.now(),
    },
  };
}

export function fetchSearchAutoCompleteFailure(word) {
  return {
    type: SEARCH_AUTOCOMPLETE.FAILURE,
    payload: {
      word,
    },
  };
}

export function fetchSearchAutoComplete(word) {
  return {
    type: SEARCH_AUTOCOMPLETE.REQUEST,
    payload: {
      word,
    },
  };
}

export function clearSearchAutoComplete() {
  return {
    type: SEARCH_AUTOCOMPLETE.CLEAR,
  };
}
