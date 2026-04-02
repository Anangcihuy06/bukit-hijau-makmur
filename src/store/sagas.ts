import { call, put, takeLatest, all } from 'redux-saga/effects';
import axios from 'axios';
import { fetchScrapedDataStart, fetchScrapedDataSuccess, fetchScrapedDataFailure } from './scrapeSlice';

function* fetchScrapedDataWorker(): Generator<any, void, any> {
  try {
    const response = yield call(axios.get, '/api/scrape');
    yield put(fetchScrapedDataSuccess(response.data.data));
  } catch (error: any) {
    yield put(fetchScrapedDataFailure(error.message));
  }
}

function* watchFetchScrapedData() {
  yield takeLatest(fetchScrapedDataStart.type, fetchScrapedDataWorker);
}

export default function* rootSaga() {
  yield all([
    watchFetchScrapedData(),
  ]);
}
