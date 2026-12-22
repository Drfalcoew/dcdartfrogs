import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type FeedPagingValue = {
  paging: boolean;
  setPaging: (value: boolean) => void;
};

const FeedPagingContext = createContext<FeedPagingValue>({
  paging: false,
  setPaging: () => undefined,
});

export const FeedPagingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [paging, setPaging] = useState(false);
  const value = useMemo(() => ({ paging, setPaging }), [paging]);
  return <FeedPagingContext.Provider value={value}>{children}</FeedPagingContext.Provider>;
};

export const useFeedPaging = (active: boolean): void => {
  const { setPaging } = useContext(FeedPagingContext);
  useEffect(() => {
    setPaging(active);
    return () => setPaging(false);
  }, [active, setPaging]);
};

export const useFeedPagingState = (): boolean => useContext(FeedPagingContext).paging;
