import { Badge } from "@/components/ui/badge"

export interface Post {
  url?: string;
  frontmatter: {
    title: string;
    date: string;
    topic?: string; 
    tags?: string[];
  };
}

export function PostBlogs({ posts }: {posts: Post[]}){
    const params = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
    const activeTopic = params.get('topic');
    const activeTag = params.get('tag');

    const filtered = activeTag 
        ? posts.filter(p => p.frontmatter.tags?.includes(activeTag)) 
        : posts;
    
    return (
        <>
            <div>
                {filtered.map((post) => (
                    <div key={post.url} className="mb-4">
                    <p className="flex gap-4">
                        <span>[{post.frontmatter.date.split('T')[0]}]</span>
                        <a href={post.url} className="hover:underline">
                        {post.frontmatter.title}
                        </a>
                    </p>

                    <div className="flex gap-2 ml-26 my-1">
                        <Badge variant="secondary">{post.frontmatter.topic}</Badge>
                    </div>
                    <div className="flex gap-2 ml-26">
                        {post.frontmatter.tags?.map((tg) => (
                        <Badge variant="outline">{tg}</Badge>
                        ))}
                    </div>
                    </div>
                ))}
                </div>
        </>
    )
}