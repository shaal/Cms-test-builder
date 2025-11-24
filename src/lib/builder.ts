import { fetchOneEntry, getBuilderSearchParams } from '@builder.io/sdk/vue';

export const BUILDER_API_KEY = import.meta.env.PUBLIC_BUILDER_API_KEY || '';

export async function getBuilderContent(model: string, url: string) {
  const urlPath = new URL(url).pathname || '/';

  const content = await fetchOneEntry({
    model,
    apiKey: BUILDER_API_KEY,
    options: getBuilderSearchParams(new URLSearchParams(url)),
    userAttributes: {
      urlPath,
    },
  });

  return content;
}
