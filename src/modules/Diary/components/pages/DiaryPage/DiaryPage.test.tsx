import React from "react";

import { MemoryRouter } from "react-router-dom";

import { render } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import "@testing-library/jest-dom/vitest";

import { createFullDiary, createMinimalDiary } from "../../../../../../e2e/helpers/test-data";

import { DiaryPage } from "./DiaryPage";

import type { IDiaryPage } from "@/interfaces/IDiary";

// Мокаем SCSS модули
vi.mock("./DiaryPage.module.scss", () => ({
  default: {
    description: "description",
  },
}));

// Мокаем зависимости
vi.mock("@/modules/Diary/hooks", () => ({
  useGetDiaryPage: vi.fn(),
}));

vi.mock("@/core/hooks", () => ({
  useAppRouter: vi.fn(() => ({
    goToCreateNotePage: vi.fn(),
    goToDiariesPage: vi.fn(),
  })),
}));

vi.mock("@/modules/Diary/Notes/components", () => ({
  NotesList: ({ diaryId, onAdd }: { diaryId?: string; onAdd?: () => void }) => (
    <div data-testid="notes-list">
      <div>NotesList for diary: {diaryId}</div>
      <button onClick={onAdd}>Add Note</button>
    </div>
  ),
}));

import { useGetDiaryPage } from "@/modules/Diary/hooks";

describe("DiaryPage", () => {
  const renderDiaryPage = (diaryId: string = "test-diary-id") => {
    return render(
      <MemoryRouter initialEntries={[`/diary/${diaryId}`]}>
        <DiaryPage />
      </MemoryRouter>
    );
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should render DiaryPage with full data snapshot", () => {
    const fullDiary = createFullDiary() as IDiaryPage;
    vi.mocked(useGetDiaryPage).mockReturnValue({
      diaryId: "test-diary-id",
      diaryPage: fullDiary,
      isLoading: false,
    });

    const { container } = renderDiaryPage();
    expect(container).toMatchSnapshot("diary-page-full-data");
  });

  it("should render DiaryPage with minimal data snapshot", () => {
    const minimalDiary = createMinimalDiary() as IDiaryPage;
    vi.mocked(useGetDiaryPage).mockReturnValue({
      diaryId: "test-diary-id",
      diaryPage: minimalDiary,
      isLoading: false,
    });

    const { container } = renderDiaryPage();
    expect(container).toMatchSnapshot("diary-page-minimal-data");
  });

  it("should render DiaryPage with no description snapshot", () => {
    const diaryWithoutDescription = createMinimalDiary() as IDiaryPage;
    vi.mocked(useGetDiaryPage).mockReturnValue({
      diaryId: "test-diary-id",
      diaryPage: diaryWithoutDescription,
      isLoading: false,
    });

    const { container } = renderDiaryPage();
    expect(container).toMatchSnapshot("diary-page-no-description");
  });

  it("should render NotesList component", () => {
    const diary = createMinimalDiary() as IDiaryPage;
    vi.mocked(useGetDiaryPage).mockReturnValue({
      diaryId: "test-diary-id",
      diaryPage: diary,
      isLoading: false,
    });

    const { getByTestId } = renderDiaryPage("test-diary-123");
    expect(getByTestId("notes-list")).toBeInTheDocument();
  });

  it("should not render description when it is empty", () => {
    const diary = createMinimalDiary() as IDiaryPage;
    vi.mocked(useGetDiaryPage).mockReturnValue({
      diaryId: "test-diary-id",
      diaryPage: diary,
      isLoading: false,
    });

    const { container } = renderDiaryPage();
    const description = container.querySelector('[class*="description"]');
    // Описание не должно отображаться, если оно пустое
    expect(description).not.toBeInTheDocument();
  });

  it("should render description when it exists", () => {
    const diary = createFullDiary() as IDiaryPage;
    vi.mocked(useGetDiaryPage).mockReturnValue({
      diaryId: "test-diary-id",
      diaryPage: diary,
      isLoading: false,
    });

    const { getByText } = renderDiaryPage();
    expect(getByText(diary.description)).toBeInTheDocument();
  });
});













