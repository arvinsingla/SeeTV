import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useDebounce } from 'use-debounce';
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query"
import { SearchEvent, SelectItemEvent, TvosSearchView, type SearchResult } from 'expo-tvos-search';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import useAppStore from '@/lib/store';
import { MediaType } from '@/lib/types';
import { EMPTY_SETTINGS_TEXT, TMDB_IMAGE_URL } from '../../lib/constants';

export default function SearchScreen() {
	const [searchString, setSearchString] = useState('')
	const [searchValue] = useDebounce(searchString, 1000)
	const { client, hasValidSettings } = useAppStore()
	const router = useRouter();

	const queryClient = useQueryClient()
	const {
		fetchNextPage,
		isFetching,
		data,
	} = useInfiniteQuery({
		queryKey: ['search', searchValue],
		queryFn: ({ pageParam }) => client?.search.getSearch(searchValue, pageParam),
		initialPageParam: 1,
		getNextPageParam: (lastPage: any) => {
			if (lastPage?.page && lastPage?.totalPages && lastPage.page < lastPage.totalPages) {
				return lastPage.page + 1
			}
			return undefined
		},
		enabled: searchValue !== '',
	})

	useEffect(() => {
		return () => {
			queryClient.removeQueries({ queryKey: ['search'] })
		}
	}, [])

	const media = data?.pages ? data?.pages.map((page) => page?.results).flat() : []

	const onSearch = (event: SearchEvent) => {
		setSearchString(event.nativeEvent.query)
	}

	const handlePress = (event: SelectItemEvent) => {
		const item = media.find((mediaItem) => {
			return mediaItem?.id?.toString() == event.nativeEvent.id
		})
		if (!item) {
			return
		}
		switch (item.mediaType) {
			case MediaType.movie:
				// @ts-ignore
				router.navigate(`/movie/${item.id}`)
				break
			case MediaType.tv:
				// @ts-ignore
				router.navigate(`/tv/${item.id}`)
				break
			case MediaType.person:
				// @ts-ignore
				router.navigate(`/person/${item.id}`)
				break
		}
	}

	// const onEndReached = () => {
	// 	if (searchValue !== '') {
	// 		fetchNextPage
	// 	}
	// }


	if (!hasValidSettings) {
		return (
			<ParallaxScrollView>
				<ThemedText>{EMPTY_SETTINGS_TEXT}</ThemedText>
			</ParallaxScrollView>
		)
	}

	const results: SearchResult[] = media.map((mediaItem, index) => {
		console.log(mediaItem)
		let title = ''
		let imageUrl = 'file://assets/images/not-found-logo.png'
		if (mediaItem?.mediaType === MediaType.person) {
			// @ts-ignore
			title = mediaItem.name
			// @ts-ignore
			if (mediaItem.profilePath) {
				// @ts-ignore
				imageUrl = `${TMDB_IMAGE_URL}${mediaItem.profilePath}`
			}
		} else {
			// @ts-ignore
			title = mediaItem.title || mediaItem.name
			// @ts-ignore
			if (mediaItem.posterPath) {
				// @ts-ignore
				imageUrl = `${TMDB_IMAGE_URL}${mediaItem.posterPath}`
			}

		}
		return {
			id: mediaItem?.id?.toString() || index.toString(),
			title,
  			imageUrl
		}
	});

	return (
		<TvosSearchView
			results={results}
			columns={5}
			placeholder="Search..."
			isLoading={isFetching}
			topInset={80}
			onSearch={onSearch}
      		onSelectItem={handlePress}
			textColor="#E5E5E5"
			accentColor="#ffffff"
			cardWidth={280}
			cardHeight={420}
			overlayTitleSize={18}
			style={{ flex: 1 }}
		/>
  	);
}
