import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMe, setAuthReady } from '../../store/authSlice';
import { getStoredToken } from '../../utils/authStorage';
import Loader from '../common/Loader';

export default function AuthBootstrap({ children }) {
  const dispatch = useDispatch();
  const { authReady } = useSelector((s) => s.auth);

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      if (getStoredToken()) {
        await dispatch(fetchMe());
      }
      if (!cancelled) dispatch(setAuthReady());
    };
    init();
    return () => {
      cancelled = true;
    };
  }, [dispatch]);

  if (!authReady) return <Loader label="Restoring session…" />;
  return children;
}
