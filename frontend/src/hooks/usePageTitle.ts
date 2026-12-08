import { useEffect } from "react";

export default function usePageTitle(pageTitle: string) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${pageTitle} | Kotoba Deck`;

    return () => {
      document.title = previousTitle;
    };
  }, [pageTitle]);
}
