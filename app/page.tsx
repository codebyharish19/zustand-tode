import Image from "next/image";

import TodoList from "@/components/TodoList";

export default function Home() {



  return (
    <div>
    
         <div className="flex flex-row justify-between items-center p-10">

      
        <Image
          
          src="/one9-logo.svg"
          alt="Next.js logo"
          width={180}
          height={58}
          priority
        />


        <div>

          <ul className="flex flex-row gap-10 text-2xl">
            <li>home</li>
            <li>about</li>
            <li>contact</li>
          </ul>
        </div>

        </div>


        <div className="p-10">
          <TodoList />
    
        </div>
    </div>
  );
}
