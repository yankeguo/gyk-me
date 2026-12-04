import { aiAtHome } from "~/content/ai-at-home";
import { PostArticle, PostBackLink, postMeta } from "~/pages/post";

export const aiAtHomePostMeta = postMeta(aiAtHome);

export function PostPage() {
  return (
    <PostArticle post={aiAtHome}>
      <PostBackLink />
    </PostArticle>
  );
}
