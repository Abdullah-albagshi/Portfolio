/** Real excerpts from the public repositories. */
export type Snippet = { file: string; source: string };

// itunes-podcast-search-api
export const searchAndStore: Snippet = {
	file: 'itunes.service.ts',
	source: `async searchAndStorePodcasts(name: string): Promise<Podcast[]> {
  try {
    // Fetch data from iTunes API
    const response = await axios.get<iTunesPodcastResponse>(
      \`https://itunes.apple.com/search\`,
      {
        params: {
          term: name,
          limit: 50,
          media: 'podcast',
        },
      },
    );

    if (response?.data?.resultCount === 0 || !response?.data?.results) {
      return [];
    }`,
};

// itunes-podcast-search-ui
export const searchHeader: Snippet = {
	file: 'SearchHeader.tsx',
	source: `useEffect(() => {
  const handler = setTimeout(() => {
    const currentQuery = searchParams.get('q') || '';
    if (input !== currentQuery) {
      const params = new URLSearchParams(searchParams.toString());
      if (input) {
        params.set('q', input);
      } else {
        params.delete('q');
      }
      router.replace(\`?\${params.toString()}\`);
    }
  }, 500);

  return () => clearTimeout(handler);
}, [input, router, searchParams]);`,
};

// nextjs-socially
export const getUserById: Snippet = {
	file: 'user.action.ts',
	source: `export async function getUserById(clerkId: string) {
  return prisma.user.findUnique({
    where: {
      clerkId: clerkId,
    },
    include: {
      _count: {
        select: {
          followers: true,
          following: true,
          posts: true,
        },
      },
    },
  });
}`,
};
