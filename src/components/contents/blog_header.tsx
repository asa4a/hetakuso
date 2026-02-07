import React from 'react';
import { Badge } from "@/components/ui/badge";

interface blg {
  title?: string;
  topic?: string;
  tags?: string[];
  date?: string;
}

export const BlogHeader = ({ title, topic, tags, date }: blg) => {
  return (
    <div className="flex gap-2 mb-10">
        <Badge>{date}</Badge>
        {topic && <Badge variant="secondary">{topic}</Badge>}
        {tags?.map((tg) => (
          <Badge key={tg} variant="outline">
            {tg}
          </Badge>
        ))}
    </div>
  );
};