import { collectionsMovie, collectionsTv } from "@/data/data";
import { genre } from "@/types/movieTypes";
import Image from "next/image";
import HeaderHoverRenderGanres from "./HeaderHoverRenderGanres";
import HedaerHoverCollections from "./HedaerHoverCollections";
import HeaderHoverTopRated from "./HeaderHoverTopRated";
import {renderGenres} from '@/lib/renderGenres.js'
import { useGetMoviesByType } from "@/hooks/useGetMoviesByType";

interface HeadaerHoverMenuProps {
  dataList: genre[];
  isActiveHoverId: number | null;
  type: "movie" | "tv";
}

export default function HeadaerHoverMenu({
  dataList,
  isActiveHoverId,
  type,
}: HeadaerHoverMenuProps) {
  const collections = type === "movie" ? collectionsMovie : collectionsTv;
  const {popular , topRated} = useGetMoviesByType(type);

  console.log(popular)
  return (
    <div className="h-[600px] z-50 bg-[#0f0f0f] shadow-gray-700 shadow grid grid-cols-14   p-4 ">
      <HeaderHoverRenderGanres dataList={dataList} type={type} />
      <HedaerHoverCollections collections={collections} />
      <HeaderHoverTopRated popular={popular} dataList={dataList} />
      <div className="col-span-4 flex items-center justify-center max-w-full">
        <div className="relative w-[400px] h-[500px] text-white ">
          <Image
            src={`https://image.tmdb.org/t/p/w342${topRated?.poster_path}`}
            alt={""}
            fill
            className="rounded-xl object-cover z-40"
          />
          <div className="absolute z-50 p-10 flex  flex-col justify-end h-full">
            <span>
              <span className=" mb-2  text-[#C8A454] uppercase">Премьера</span>
            </span>
            <span className="text-2xl">
              {" "}
              {topRated?.name || topRated?.title}
            </span>
            <span className=" mb-2 text-sm text-gray-300">{renderGenres(topRated , dataList)}</span>

            <button className="bg-[#ebac1b] text-black px-5 py-2 rounded-md  w-fit cursor-pointer font-sans hover:bg-yellow-600 transition hover:text-white">Смотреть трейлер</button>
          </div>
          <div className="absolute z-45 w-full h-full bg-black/10"></div>

          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black  via-black/80 to-transparent z-45" />
        </div>
      </div>
    </div>
  );
}
