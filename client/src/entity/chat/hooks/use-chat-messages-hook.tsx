"use client";
import { useCallback, useRef } from "react";
import { useChatMessages } from "../queries/queries";

export const useChatMessagesHook = (
  companyId: string,
  conversationId: string,
  enabled: boolean,
) => {
  const {
    data: messages,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useChatMessages(companyId, conversationId, enabled);

  const cursorRef = useIntersection(() => {
    if (hasNextPage && !isFetchingNextPage) {
      void fetchNextPage();
    }
  });

  const cursor = <div ref={cursorRef}></div>;

  return { messages, isLoading, cursor };
};

export function useIntersection(onIntersect: () => void) {
  const unsubscribe = useRef(() => {});

  return useCallback(
    (el: HTMLDivElement | null) => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((intersection) => {
          if (intersection.isIntersecting) {
            onIntersect();
          }
        });
      });

      if (el) {
        observer.observe(el);
        unsubscribe.current = () => observer.disconnect();
      } else {
        unsubscribe.current();
      }
    },
    [onIntersect],
  );
}
