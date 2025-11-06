import React from "react";
import { ChevronDown, ChevronRight, Trash2 } from "lucide-react";
import SortableList from "./SortableList";

interface Chapter {
  id: number;
  title: string;
  order: number;
  contents: {
    id: number;
    title: string;
    description?: string;
    video_url?: string;
    order: number;
  }[];
  articles: {
    id: number;
    title: string;
    url?: string;
    order: number;
  }[];
}
type ItemType = "article" | "content";

interface ChapterContentArticleListsProps {
  chapters: Chapter[];
  onItemOrderChange: (type: ItemType, chapterId: number, newList: any[]) => void;
  onItemEdit: (type: ItemType, chapterId: number, item: any) => void;
  onItemDelete: (type: ItemType, item: any) => void;
  onChapterDelete?: (chapter: Chapter) => void;
}

const ChapterContentArticleLists: React.FC<ChapterContentArticleListsProps> = ({
  chapters,
  onItemOrderChange,
  onItemEdit,
  onItemDelete,
  onChapterDelete,
}) => {
  const [expandedChapters, setExpandedChapters] = React.useState<Set<number>>(new Set());
  const [openContentLists, setOpenContentLists] = React.useState<Set<number>>(new Set());
  const [openArticleLists, setOpenArticleLists] = React.useState<Set<number>>(new Set());

  const toggleSet = (setFn: React.Dispatch<React.SetStateAction<Set<number>>>) =>
    (id: number) => setFn(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const toggleChapter = toggleSet(setExpandedChapters);
  const toggleContentList = toggleSet(setOpenContentLists);
  const toggleArticleList = toggleSet(setOpenArticleLists);

  return (
    <div className="space-y-4">
      {chapters.map((chapter) => {
        const isChapterOpen = expandedChapters.has(chapter.id);
        const isContentOpen = openContentLists.has(chapter.id);
        const isArticleOpen = openArticleLists.has(chapter.id);

        return (
          <div
            key={chapter.id}
            className="bg-white rounded-lg border border-gray-400"
          >
            <div className="px-4 py-3 flex items-center justify-between">
              <div
                className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 rounded px-2 py-1"
                onClick={() => toggleChapter(chapter.id)}
              >
                {isChapterOpen  ? (
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-gray-500" />
                )}
                <h5 className="font-medium text-gray-900">
                  Kapitel {chapter.order}: {chapter.title}
                </h5>
                <span className="text-xs text-gray-500">
                  ({chapter.contents.length} Videos und {chapter.articles.length} Lernbeiträge)
                </span>
              </div>
              {onChapterDelete && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onChapterDelete(chapter);
                  }}
                  className="text-sm text-red-600 hover:text-red-900 p-1"
                  aria-label="Kapitel löschen"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>

            {isChapterOpen && (
              <div className="border-t border-gray-200 p-4 bg-gray-50 rounded-b-lg space-y-4">
                {/* Videos-Wrapper (eigener Toggle) */}
                <div className="rounded-md border border-gray-200 bg-white">
                  <button
                    type="button"
                    className="w-full flex items-center justify-between px-3 py-2"
                    onClick={() => toggleContentList(chapter.id)}
                  >
                    <div className="flex items-center space-x-2">
                      {isContentOpen ? (
                        <ChevronDown className="h-4 w-4 text-gray-500" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-gray-500" />
                      )}
                      <h6 className="text-sm font-medium text-gray-900">
                        Videos ({chapter.contents.length})
                      </h6>
                    </div>
                    <span className="text-xs text-gray-500">
                      Drag &amp; Drop nur innerhalb dieses Abschnitts
                    </span>
                  </button>

                  {isContentOpen && (
                    <div className="border-t border-gray-200 p-3 bg-gray-50">
                      {chapter.contents.length === 0 ? (
                        <p className="text-sm text-gray-500">Keine Videos in diesem Kapitel.</p>
                      ) : (
                        <SortableList
                          items={chapter.contents}
                          onOrderChange={(newList) =>
                            onItemOrderChange("content", chapter.id, newList)
                          }
                          onEdit={(item) => onItemEdit("content", chapter.id, item)}
                          onDelete={(item) => onItemDelete("content", item)}
                          groupId={`chapter-${chapter.id}-contents`}
                        />
                      )}
                    </div>
                  )}
                </div>

                {/* Artikel-Wrapper (eigener Toggle) */}
                <div className="rounded-md border border-gray-200 bg-white">
                  <button
                    type="button"
                    className="w-full flex items-center justify-between px-3 py-2"
                    onClick={() => toggleArticleList(chapter.id)}
                  >
                    <div className="flex items-center space-x-2">
                      {isArticleOpen ? (
                        <ChevronDown className="h-4 w-4 text-gray-500" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-gray-500" />
                      )}
                      <h6 className="text-sm font-medium text-gray-900">
                        Lernbeiträge ({chapter.articles.length})
                      </h6>
                    </div>
                    <span className="text-xs text-gray-500">
                      Drag &amp; Drop nur innerhalb dieses Abschnitts
                    </span>
                  </button>

                  {isArticleOpen && (
                    <div className="border-t border-gray-200 p-3 bg-gray-50">
                      {chapter.articles.length === 0 ? (
                        <p className="text-sm text-gray-500">Keine Lernbeiträge in diesem Kapitel.</p>
                      ) : (
                        <SortableList
                          items={chapter.articles}
                          onOrderChange={(newList) =>
                            onItemOrderChange("article", chapter.id, newList)
                          }
                          onEdit={(item) => onItemEdit("article", chapter.id, item)}
                          onDelete={(item) => onItemDelete("article", item)}
                          groupId={`chapter-${chapter.id}-articles`}
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ChapterContentArticleLists;
