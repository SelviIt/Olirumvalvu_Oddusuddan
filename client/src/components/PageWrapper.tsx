import { IoMdArrowBack } from "react-icons/io";
import { useNavigate } from "react-router";

const PageWrapper: React.FC<{title: string; children: React.ReactNode}> = ({title, children}) => {
    const navigate = useNavigate();
  return (
   <div className="h-full flex flex-col rounded-md">
         <header className="p-4 shadow-sm">
           <div className="flex items-center">
             <button
               onClick={() => navigate(-1)}
               className="mr-4"
             >
              <IoMdArrowBack className="w-6 h-6" />
             </button>
             <h1 className="text-xl font-bold">{title}</h1>
           </div>
         </header>
         <main className="flex-grow p-6">
           {children}
         </main>
       </div>
     );
}

export default PageWrapper