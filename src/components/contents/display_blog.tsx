import React, { useState, useMemo } from 'react';
import { PostBlogs } from "./by_dates";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

export function DisplayBlog({ allPosts, tags, topics }: any) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const filteredPosts = useMemo(() => {
    return allPosts.filter((post: any) => {
      const postTags = post.frontmatter.tags || [];
      const postTopics = post.frontmatter.topic || [];
      
      const matchesTag = !selectedTag || postTags.includes(selectedTag);
      const matchesTopic = !selectedTopic || postTopics.includes(selectedTopic);
      
      return matchesTag && matchesTopic;
    });
  }, [selectedTag, selectedTopic, allPosts]);

  return (
    <div>
      <div className="flex flex-row gap-4 mb-10 items-center">
        <div className="w-64">
          <Combobox items={tags} value={selectedTag} onValueChange={setSelectedTag}>
            <ComboboxInput placeholder="Filter by tags..." />
            <ComboboxContent>
              <ComboboxEmpty>No tags found.</ComboboxEmpty>
              <ComboboxList>
                {(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>

        <div className="w-64">
          <Combobox items={topics} value={selectedTopic} onValueChange={setSelectedTopic}>
            <ComboboxInput placeholder="Filter by topics..." />
            <ComboboxContent>
              <ComboboxEmpty>No topics found.</ComboboxEmpty>
              <ComboboxList>
                {(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>

        {(selectedTag || selectedTopic) && (
            <button 
                onClick={() => { setSelectedTag(null); setSelectedTopic(null); }}
                className="text-sm text-gray-500 hover:text-black underline">
            Clear
            </button>
        )}
      </div>

      <PostBlogs posts={filteredPosts} />
    </div>
  );
}