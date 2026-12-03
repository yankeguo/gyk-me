import { softwareAsDemo } from "~/content/software-as-demo";
import { PostArticle, PostBackLink, postMeta } from "~/pages/post";

export const softwareAsDemoPostMeta = postMeta(softwareAsDemo);

export function PostPage() {
  return (
    <PostArticle post={softwareAsDemo}>
      <PostBackLink />
    </PostArticle>
  );
}
