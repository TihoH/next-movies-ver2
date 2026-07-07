import { Movie } from "@/types/movieTypes";
import { useEffect, useState } from "react";

export function useGetMoviesByType(type: "movie" | "tv") {
  const [popularByType, setPopularByType] = useState<{
    movie?: Movie[];
    tv?: Movie[];
  }>({});

  const [topRatedByType, setTopRatedByType] = useState<{
    movie?: Movie;
    tv?: Movie;
  }>({});

  useEffect(() => {
    async function getPopular() {
      if (popularByType[type]) return;

      const response = await fetch(
        `/api/categories?type=${type}&path=popular`
      );

      const data = await response.json();

      const movies = data.results
        .filter((item: Movie) => item.vote_count > 400)
        .sort((a: Movie, b: Movie) => b.vote_average - a.vote_average)
        .slice(0, 4);

      setPopularByType((prev) => ({
        ...prev,
        [type]: movies,
      }));
    }

    async function getTopRated() {
      if (topRatedByType[type]) return;

      const response = await fetch(
        `/api/categories?type=${type}&path=top_rated`
      );

      const data = await response.json();

      const movie = data.results
        .filter((item: Movie) => item.vote_count > 100)
        .sort((a: Movie, b: Movie) => b.vote_average - a.vote_average)[0];

      setTopRatedByType((prev) => ({
        ...prev,
        [type]: movie,
      }));
    }

    getPopular();
    getTopRated();
  }, [type]);

  return {
    popular: popularByType[type] || [],
    topRated: topRatedByType[type],
  };
}