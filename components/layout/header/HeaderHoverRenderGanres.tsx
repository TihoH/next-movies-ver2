import { genre } from "@/types/movieTypes";
import Link from "next/link";
import React from "react";

interface HeaderHoverRenderGanresProps{
  dataList: genre[]
  type: string
}

export default function HeaderHoverRenderGanres({dataList , type}: HeaderHoverRenderGanresProps) {
  return (
    <div className="col-span-2 w-full overflow-y-scroll custom-scroll">
      <h3 className=" mb-2 text-xl text-[#C8A454]">Жанры</h3>
      <ul className=" flex flex-col  gap-3    ">
        {dataList?.map((genre) => (
          <li className="hover:text-white" key={genre.id}>
            <Link
              href={`/catalog/${type}?/${genre.id}&page=1`}
              className="hover:ml-2 transition-all hover:scale-110 duration-200 inline-block"
            >
              {genre.name.charAt(0).toUpperCase() + genre.name.slice(1)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
