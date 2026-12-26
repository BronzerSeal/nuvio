"use client";
import { useCallback, useRef } from "react";
import { useCompanyMemberships } from "../queries/queries";

export const useCompanyMembersHook = (companyId: string, enabled: boolean) => {
  const {
    data: members,
    isLoading,
    fetchNextPage,
    // hasNextPage,
    // isFetchingNextPage,
  } = useCompanyMemberships(companyId, enabled);

  const cursorRef = useIntersection(() => {
    fetchNextPage();
  });

  const cursor = (
    <div ref={cursorRef}>
      {/* {isFetchingNextPage && <UserPostSkeleton />}
      {!hasNextPage && (
        <Chip className="text-2xl mt-2" color="danger" radius="sm">
          No posts yet
        </Chip>
      )} */}
    </div>
  );

  return { members, isLoading, cursor };
};

export function useIntersection(onIntersect: () => void) {
  const unsubscribe = useRef(() => {});

  return useCallback((el: HTMLDivElement | null) => {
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
  }, []);
}
