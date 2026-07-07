import { genre, Movie } from '@/types/movieTypes';
import Image from 'next/image';
import { Star } from "lucide-react";
import {renderGenres} from '@/lib/renderGenres.js'


interface HeaderHoverTopRatedProps{
    popular: Movie []
    dataList: genre[];
}

export default function HeaderHoverTopRated({popular , dataList}: HeaderHoverTopRatedProps) {
  return (
         <div className="col-span-5 pl-4 ">
           <div className=" border-r border-gray-900 h-full w-full px-5">
             <h3 className=" mb-2 text-xl text-[#C8A454]">Сейчас в тренде</h3>
             <ul className="flex  flex-col gap-3 ">
               {popular?.map((item) => {
                 return (
                   <li key={item.id} className="flex items-center gap-3">
                     <Image
                       src={`https://image.tmdb.org/t/p/w342${item.backdrop_path}`}
                       alt={""}
                       width={160}
                       height={200}
                       className="rounded-xl"
                     />
                     <div>
                       <span className="text-xl text-white">
                         {item.title || item.name}
                       </span>
                       <div>
                         <span>{renderGenres(item , dataList)}</span>
                       </div>
                       <div className="flex items-center gap-2">
                         <span>
                           <Star size={16} className="text-[#C8A454]" />
                         </span>
                         <span> {item.vote_average.toFixed(1)}</span>
                       </div>
                     </div>
                   </li>
                 );
               })}
             </ul>
           </div>
           <div></div>
         </div>
  )
}
