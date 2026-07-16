import { useState } from 'react';

export function useParam(defaultTab) {
  const [param, setParam] = useState(defaultTab);
  const navigate = (tab) => setParam(tab);
  return [param, navigate];
}