import axios from 'axios';
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback
} from 'react';
import { useSearchParams } from 'react-router-dom';

const API_URL = 'https://rickandmortyapi.com/api/character/';

export function DataProvider({ children }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activePage, setActivePage] = useState(0);
  const [characters, setCharacters] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [isError, setIsError] = useState(false);
  const [info, setInfo] = useState({});
  const [apiURL, setApiURL] = useState(API_URL);

  const buildApiURL = useCallback(() => {
    const url = new URL(API_URL);

    const page = searchParams.get('page') || '1';
    const name = searchParams.get('name');
    const type = searchParams.get('type');
    const status = searchParams.get('status');
    const gender = searchParams.get('gender');
    const species = searchParams.get('species');

    url.searchParams.set('page', page);
    if (name) url.searchParams.set('name', name);
    if (type) url.searchParams.set('type', type);
    if (status) url.searchParams.set('status', status);
    if (gender) url.searchParams.set('gender', gender);
    if (species) url.searchParams.set('species', species);

    return url.toString();
  }, [searchParams]);

  const syncActivePageWithUrl = useCallback(() => {
    const pageFromUrl = parseInt(searchParams.get('page') || '1');
    setActivePage(pageFromUrl);
  }, [searchParams]);

  const fetchData = useCallback(async (url) => {
    setIsFetching(true);
    setIsError(false);

    axios
      .get(url)
      .then(({ data }) => {
        setIsFetching(false);
        setCharacters(data.results);
        setInfo(data.info);
      })
      .catch((e) => {
        setIsFetching(false);
        setIsError(true);
        console.error(e);
      });
  }, []);

  useEffect(() => {
    const url = buildApiURL();
    fetchData(url);
    syncActivePageWithUrl();
  }, [buildApiURL, fetchData, syncActivePageWithUrl]);

  const updateUrlPage = useCallback(
    (page) => {
      const newParams = new URLSearchParams(searchParams);
      newParams.set('page', page);
      setSearchParams(newParams);
    },
    [searchParams, setSearchParams]
  );

  const dataValue = useMemo(
    () => ({
      activePage,
      setActivePage: (page) => {
        setActivePage(page);
        updateUrlPage(page);
      },
      apiURL,
      setApiURL,
      characters,
      fetchData,
      isFetching,
      isError,
      info
    }),
    [
      activePage,
      apiURL,
      characters,
      isFetching,
      isError,
      info,
      fetchData,
      updateUrlPage
    ]
  );

  return (
    <DataContext.Provider value={dataValue}>{children}</DataContext.Provider>
  );
}

const DataContext = createContext({});

export const useData = () => useContext(DataContext);
