import { afterGeneralSoftware } from "~/content/after-general-software";
import { PostArticle, PostBackLink, postMeta } from "~/pages/post";

export const afterGeneralSoftwarePostMeta = postMeta(afterGeneralSoftware);

export function PostPage() {
  return (
    <PostArticle post={afterGeneralSoftware}>
      <PostBackLink />
    </PostArticle>
  );
}
