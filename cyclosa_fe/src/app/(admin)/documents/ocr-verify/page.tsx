"use client";

import { useState } from "react";
import { useGetDocumentDetailQuery, useGetDocumentsQuery } from "@/features/digital-records";
import { SplitScreenReview } from "@/features/digital-records/components/split-screen-review";

export default function DocumentOcrVerifyPage() {
  const [selectedId, setSelectedId] = useState("");
  const { data, isLoading, isError, isFetching: selectOptionsLoading0 } = useGetDocumentsQuery({ page: 0, size: 50 });
  const documents = data?.items ?? [];
  const currentId = selectedId || documents[0]?.id || "";
  const { currentData: document, isFetching } = useGetDocumentDetailQuery(currentId, { skip: !currentId });

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold">Đối soát OCR</h1>
        <label className="mt-2 flex max-w-lg flex-col gap-1 text-sm">
          Tài liệu
          <select className="rounded-md border bg-background p-2" value={currentId} onChange={event => setSelectedId(event.target.value)} aria-busy={selectOptionsLoading0} disabled={selectOptionsLoading0}>
            {(selectOptionsLoading0 || isError || documents.length === 0) && (
              <option value="" disabled>
                {selectOptionsLoading0 ? "Đang tải tài liệu..." : isError ? "Không tải được danh sách tài liệu" : "Không có tài liệu phù hợp"}
              </option>
            )}
            {documents.map(item => <option key={item.id} value={item.id}>{item.documentCode} · {item.title}</option>)}
          </select>
        </label>
      </div>
      {document ? <SplitScreenReview key={document.id} document={document} /> : (
        <p className="text-sm text-muted-foreground">
          {isLoading || isFetching ? "Đang tải tài liệu…" : isError ? "Không thể tải danh sách tài liệu." : "Chưa có tài liệu để đối soát."}
        </p>
      )}
    </div>
  );
}
