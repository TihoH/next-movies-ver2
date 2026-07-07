import { CollectionItem } from "@/types/movieTypes";
import Link from "next/link";
import React from "react";

interface HedaerHoverCollectionsProps {
  collections: CollectionItem[];
}

export default function HedaerHoverCollections({
  collections,
}: HedaerHoverCollectionsProps) {
  return (
    <div className="col-span-3 pl-4 ">
      <div className=" border-r border-gray-900 h-full w-full pl-5">
        <h3 className=" mb-2 text-xl text-[#C8A454]">Подборки</h3>
        <ul className="flex  flex-col gap-3 ">
          {collections.map((item) => {
            const Icon = item.icon;

            return (
              <li
                key={item.id}
                className="flex items-center gap-3 hover:text-white group  cursor-pointer "
              >
                <Link href={`catalog/movie?category=${item.link}`} className="flex items-center gap-3 hover:text-white group  cursor-pointer">
                  <Icon
                    size={20}
                    strokeWidth={1.8}
                    className="group-hover:text-yellow-400"
                  />

                  <div>
                    <span className="block">{item.title}</span>
                    <span className="text-sm text-gray-500">
                      {item.subTitle}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div></div>
    </div>
  );
}
