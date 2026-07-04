import { useState, useEffect } from 'react';

export const useVisitorCounter = () => {
  const [visitorCount, setVisitorCount] = useState<number>(0);

  useEffect(() => {
    const hasVisitedThisSession = sessionStorage.getItem('visited');
    let count = parseInt(localStorage.getItem('visitor_count') || '0', 10);
    
    if (count === 0) {
      // Baseline visit count to look professional
      count = 1337;
    }

    if (!hasVisitedThisSession) {
      count += 1;
      localStorage.setItem('visitor_count', count.toString());
      sessionStorage.setItem('visited', 'true');
    }
    
    setVisitorCount(count);
  }, []);

  return visitorCount;
};
