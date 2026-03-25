"use client";

import * as React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { RefreshCcw, ArrowUp, Trash2 } from "lucide-react";

import { fetchUsers, fetchPosts } from "@/services/jsonplaceholder";
import { EmployeeCardSkeleton } from "@/components/employees/EmployeeCardSkelton";
import { EmployeeCard } from "@/components/employees/EmployeeCard";
import { mapEmployees } from "@/lib/mapEmployees";

import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useSort } from "@/hooks/useSort";
import { highlightText } from "@/lib/highlight";
import { ZodiacAnalytics } from "@/components/employees/ZodiacAnalytics";
import { CsvUpload } from "@/components/employees/CsvUpload";
import { EmptyState } from "@/components/shared/EmptyState";

const PAGE_SIZE = 10;

export default function EmployeesPage() {
  const queryClient = useQueryClient();

  const [hiddenIds, setHiddenIds] = React.useState<Set<string>>(() => new Set());
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(() => new Set());

  const [page, setPage] = React.useState(1);
  const [showScrollTop, setShowScrollTop] = React.useState(false);

  const [query, setQuery] = React.useState("");
  const debouncedQuery = useDebouncedValue(query, 300);

  const onChangeQuery = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value),
    []
  );

  const [csvFile, setCsvFile] = React.useState<File | null>(null);
  const onCsvFile = React.useCallback((f: File | null) => setCsvFile(f), []);

  const employeesQuery = useQuery({
    queryKey: ["employees", debouncedQuery],
    queryFn: async ({ signal, queryKey }) => {
      const [, qRaw] = queryKey as ["employees", string];
      const q = (qRaw ?? "").trim().toLowerCase();

      const [users, posts] = await Promise.all([fetchUsers(signal), fetchPosts(signal)]);
      const all = mapEmployees(users, posts);

      if (!q) return all;

      return all.filter((u) => {
        return (
          u.name.toLowerCase().includes(q) ||
          u.department.toLowerCase().includes(q) ||
          u.zodiac.toLowerCase().includes(q) ||
          u.postTitle.toLowerCase().includes(q)
        );
      });
    },
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
  });

  const isLoading = employeesQuery.isLoading;
  const isError = employeesQuery.isError;
  const isFetching = employeesQuery.isFetching;

  const mappedUsers = React.useMemo(() => employeesQuery.data ?? [], [employeesQuery.data]);

  const afterDeleteAndFilter = React.useMemo(() => {
    return mappedUsers.filter((u) => !hiddenIds.has(u.id));
  }, [mappedUsers, hiddenIds]);

  const { sorted, sortKey, sortDir, toggleSort } = useSort(
    afterDeleteAndFilter,
    (x) => x.name,
    (x) => x.department
  );

  const onSortName = React.useCallback(() => toggleSort("name"), [toggleSort]);
  const onSortDept = React.useCallback(() => toggleSort("department"), [toggleSort]);

  React.useEffect(() => {
    setPage(1);
    setSelectedIds(new Set());
  }, [debouncedQuery, sortKey, sortDir, hiddenIds]);

  const totalPages = React.useMemo(() => {
    return Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  }, [sorted.length]);

  React.useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const pagedList = React.useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return sorted.slice(start, start + PAGE_SIZE);
  }, [sorted, page]);

  const pageNumbers = React.useMemo(() => {
    const maxButtons = 7;
    const half = Math.floor(maxButtons / 2);
    let start = Math.max(1, page - half);
    const end = Math.min(totalPages, start + maxButtons - 1);
    start = Math.max(1, end - maxButtons + 1);

    const nums: number[] = [];
    for (let n = start; n <= end; n++) nums.push(n);
    return nums;
  }, [page, totalPages]);

  const toggleSelect = React.useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const onBatchDelete = React.useCallback(() => {
    setHiddenIds((prev) => {
      const next = new Set(prev);
      selectedIds.forEach((id) => next.add(id));
      return next;
    });
    setSelectedIds(new Set());
  }, [selectedIds]);

  React.useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = React.useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const onRefetch = React.useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ["employees"] });
  }, [queryClient]);

  const isEmptyFromApi = mappedUsers.length === 0;
  const noResults = !isEmptyFromApi && sorted.length === 0;

  if (isLoading) {
    return (
      <main className="container mx-auto py-16 px-6 space-y-4">
        <div className="text-sm text-muted-foreground">Loading employees...</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <EmployeeCardSkeleton key={i} />
          ))}
        </div>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="container mx-auto py-16 px-6">
        <EmptyState
          title="Failed to load employees"
          description="Network/API error occurred."
          primaryActionLabel="Try refetch"
          onPrimaryAction={onRefetch}
        />
      </main>
    );
  }

  return (
    <main className="container mx-auto py-16 px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-muted-foreground">
          Total records: {mappedUsers.length} | After filter/sort: {sorted.length} | Showing:{" "}
          {isEmptyFromApi || noResults ? 0 : pagedList.length} (Page {page}/{totalPages})
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBatchDelete}
            disabled={selectedIds.size === 0}
            className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold transition hover:bg-accent disabled:opacity-60"
          >
            <Trash2 size={16} />
            Delete selected ({selectedIds.size})
          </button>

          <button
            type="button"
            onClick={onRefetch}
            disabled={isFetching}
            className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold transition hover:bg-accent disabled:opacity-60"
          >
            <RefreshCcw size={16} className={isFetching ? "animate-spin" : ""} />
            Refetch
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="rounded-xl border bg-background p-4 space-y-3">
          <div className="text-sm font-semibold">Search</div>

          <input
            value={query}
            onChange={onChangeQuery}
            placeholder="Search name / dept / zodiac..."
            className="w-full rounded-md border bg-background px-3 py-2 text-sm"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onSortName}
              className="rounded-md border px-3 py-2 text-sm font-semibold hover:bg-accent transition"
            >
              Sort by Name ({sortKey === "name" ? sortDir : "—"})
            </button>

            <button
              type="button"
              onClick={onSortDept}
              className="rounded-md border px-3 py-2 text-sm font-semibold hover:bg-accent transition"
            >
              Sort by Dept ({sortKey === "department" ? sortDir : "—"})
            </button>
          </div>
        </div>

        <ZodiacAnalytics items={sorted} />
        <CsvUpload file={csvFile} onFile={onCsvFile} />
      </div>

      {!isEmptyFromApi && !noResults ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-muted-foreground">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, sorted.length)} of{" "}
            {sorted.length}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="rounded-md border px-3 py-2 text-sm font-semibold hover:bg-accent transition disabled:opacity-60"
            >
              Prev
            </button>

            <div className="flex items-center gap-2">
              {pageNumbers.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  className={
                    "rounded-md border px-3 py-2 text-sm font-semibold transition " +
                    (n === page ? "bg-accent" : "hover:bg-accent")
                  }
                >
                  {n}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="rounded-md border px-3 py-2 text-sm font-semibold hover:bg-accent transition disabled:opacity-60"
            >
              Next
            </button>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {isEmptyFromApi ? (
          <div className="col-span-1 sm:col-span-2 md:col-span-3 lg:col-span-4">
            <EmptyState
              title="No employees found"
              description="API returned zero records."
              primaryActionLabel="Refetch"
              onPrimaryAction={onRefetch}
            />
          </div>
        ) : noResults ? (
          <div className="col-span-1 sm:col-span-2 md:col-span-3 lg:col-span-4">
            <EmptyState
              title="No employees found"
              description="Search/filter returned zero results."
              primaryActionLabel="Clear search"
              onPrimaryAction={() => setQuery("")}
            />
          </div>
        ) : (
          pagedList.map((u) => (
            <EmployeeCard
              key={u.id}
              name={highlightText(u.name, debouncedQuery)}
              department={u.department}
              zodiac={u.zodiac}
              selected={selectedIds.has(u.id)}
              onToggleSelect={() => toggleSelect(u.id)}
              avatarUrl={`https://api.dicebear.com/9.x/identicon/svg?seed=${u.userId}`}
            />
          ))
        )}
      </div>

      {showScrollTop ? (
        <button
          type="button"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 inline-flex items-center gap-2 rounded-full border bg-background px-4 py-3 text-sm font-semibold shadow-md hover:bg-accent transition"
        >
          <ArrowUp size={16} />
          Top
        </button>
      ) : null}
    </main>
  );
}
