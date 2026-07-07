 export function renderGenres(movie , dataList) {
    return movie?.genre_ids
      .map((id) => dataList.find((genre) => genre.id === id)?.name)
      .filter(Boolean)
      .map((name) => name.charAt(0).toUpperCase() + name.slice(1))
      .join(", ");
  }